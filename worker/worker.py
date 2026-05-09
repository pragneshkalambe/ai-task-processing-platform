import redis
import json
import os
from pymongo import MongoClient
from bson.objectid import ObjectId
from dotenv import load_dotenv

load_dotenv()

# Redis connection
redis_client = redis.Redis(host='redis', port=6379, decode_responses=True)

# MongoDB connection
mongo_client = MongoClient(os.getenv("MONGO_URI"))

# db = mongo_client["aiTaskPlatform"]

# tasks_collection = db["tasks"]

db = mongo_client["aiTaskPlatform"]

tasks_collection = db["tasks"]

print("Worker started... waiting for tasks")


def process_task(task):

    operation = task["operation"]
    input_text = task["inputText"]

    if operation == "uppercase":
        return input_text.upper()

    elif operation == "lowercase":
        return input_text.lower()

    elif operation == "reverse":
        return input_text[::-1]

    elif operation == "wordcount":
        return str(len(input_text.split()))

    else:
        return "Invalid operation"


while True:

    _, task_id = redis_client.brpop("tasks")

    print(f"Processing task: {task_id}")

    task = tasks_collection.find_one({
        "_id": ObjectId(task_id)
    })

    if task:

        tasks_collection.update_one(
            {"_id": ObjectId(task_id)},
            {
                "$set": {
                    "status": "running",
                    "logs": "Task is processing"
                }
            }
        )

        result = process_task(task)

        tasks_collection.update_one(
            {"_id": ObjectId(task_id)},
            {
                "$set": {
                    "status": "success",
                    "result": result,
                    "logs": "Task completed"
                }
            }
        )

        print(f"Task completed: {task_id}")