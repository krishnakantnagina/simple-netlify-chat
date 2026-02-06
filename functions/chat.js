let messages = [];

exports.handler = async (event) => {

  if (event.httpMethod === "POST") {
    const body = JSON.parse(event.body);
    messages.push(body);

    // keep only last 20 messages
    if (messages.length > 20) messages.shift();

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true })
    };
  }

  return {
    statusCode: 200,
    body: JSON.stringify(messages)
  };
};
