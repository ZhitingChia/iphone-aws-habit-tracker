# Iphone AWS Habit Tracker Project

### What it does:
This project is a simple habit tracker event which accepts JSON format for the habit event and saves it in DynamoDB.

### Current Plan:
iPhone shortcuts -> API GateWay -> Lambda -> DynamoDB

#### DynamoDB table keys 
* userId: String -- Partition Key
* ts:  Number (basically epoch in millis) - Sort Key

### Sample Request JSON:
```
{
  "userId": "zhitinggg",
  "habit": "guitar",
  "note":"strummed 15 mins"
}
```

### How to test in Lambda console:
Create a test event in AWS Lambda and past the request JSON in it an save. Click on Test.
