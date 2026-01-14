import {DynamoDBClient, PutItemCommand} from "@aws-sdk/client-dynamodb";
import {marshall} from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({region:"ap-southeast-1"});
const tableName = process.env.TABLE_NAME;


export const handler = async (event) => {
  console.log ("Incoming event:" + JSON.stringify(event));
  

  let validHabitEvent =  validateHabitEvent(event);

  let response;
  if (!validHabitEvent) {
    response = {
      statusCode: 400,
      body: JSON.stringify('Invalid habit event'),
    };
  } else{

    let isHabitEventSaved =  await putHabitEvent(event);

    console.log("isHabitEventSaved:" + isHabitEventSaved);

    if (!isHabitEventSaved) {
      response = {
        statusCode: 500,
        body: JSON.stringify('Failed to save habit event'),
      };
    } else {
      response = {
        statusCode: 200,
        body: JSON.stringify('Habit event saved succcessfully to DynamoDB'),
      };
    }
    
  }

  return response;
};

// userId and habit are mandatory fields
function validateHabitEvent(habitEvent) {

  if (!habitEvent.userId || !habitEvent.habit ) {
    return false;
  }
  return true;
}

async function putHabitEvent(habitEvent){
  let timestampString=Date.now();

  console.log ("Table name read from env var:" + tableName);

  var params = {
    TableName: tableName,
    Item: {
      userId: {S: habitEvent.userId.toString()},
      habit: {S: habitEvent.habit.toString()},
      ts: {N: timestampString.toString()}
    },
  };

  const putItemCommand = new PutItemCommand(params);
  console.log("putItemCommand:" + JSON.stringify(putItemCommand));
  const putItemResponse = await client.send(putItemCommand);
  return putItemResponse;
}

