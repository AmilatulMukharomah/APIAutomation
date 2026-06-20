const schema_user = {
  "type": "object",
  "properties": {
    "status": {
      "type": "integer"
    },
    "users": {
      "type": "array",
      "items": [
        {
          "type": "object",
          "properties": {
            "userId": {
              "type": "string"
            },
            "username": {
              "type": "string"
            },
            "age": {
              "type": "integer"
            },
            "protected": {
              "type": "boolean"
            }
          },
          "required": [
            "userId",
            "username",
            "age",
            "protected"
          ]
        },
        {
          "type": "object",
          "properties": {
            "userId": {
              "type": "string"
            },
            "username": {
              "type": "string"
            },
            "age": {
              "type": "integer"
            },
            "protected": {
              "type": "boolean"
            }
          },
          "required": [
            "userId",
            "username",
            "age",
            "protected"
          ]
        },
        {
          "type": "object",
          "properties": {
            "userId": {
              "type": "string"
            },
            "username": {
              "type": "string"
            },
            "age": {
              "type": "integer"
            },
            "protected": {
              "type": "boolean"
            }
          },
          "required": [
            "userId",
            "username",
            "age",
            "protected"
          ]
        }
      ]
    }
  },
  "required": [
    "status",
    "users"
  ]
}

export default schema_user;