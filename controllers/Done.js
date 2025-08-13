'use strict';

var request = require('request');

module.exports.donePOST = function donePOST (req, res, next, board, row) {
  
  console.log('Mark CRM item as Done ' + board)

  console.log(req.headers);

  // Get bearer token 
  const bearerToken = req.headers.authorization;
  console.log("Bearer Token: " + bearerToken);;

  const graphqlCreateItem = 'mutation UpdateColumnValue {change_simple_column_value(board_id: ' + board + ', item_id: ' + row + ', column_id: "status", value: "Done") {id}}'
  console.log("QUERY:" + graphqlCreateItem)

  // API
  const mondayURL = 'https://api.monday.com/v2/'

  var options = {
    method: 'POST',
    url: mondayURL,
    headers: {
      Authorization: bearerToken,
    },
    body: JSON.stringify({
      "query": graphqlCreateItem
    })
  }
  request(options, function (error, response) {
    if (error) {
      const errorResponse = { response: '99: Error: ' + error }
      console.log(errorResponse)
      res.send(errorResponse)
    } else {
      const responseStr = response.body
      const returnResponse = { response: responseStr }
      console.log(returnResponse)
      res.send(returnResponse)
    }
  })

}
