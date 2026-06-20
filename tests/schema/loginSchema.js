const schema_login = {
  "type": "object",
  "properties": {
    "status": {
      "type": "integer"
    },
    "token": {
      "type": "string"
    },
    "message": {
      "type": "string"
    }
  },
  "required": [
    "status",
    "token",
    "message"
  ]
}

export default (schema_login);