'use strict';


/**
 * Get board from Monday.com
 * Get board from Monday.com
 *
 * board String Monday board name
 * returns OutputSet
 **/
exports.boardGET = function(board) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "Docs" : [ {
    "id" : "8255566264",
    "email" : "pwong@gmail.com",
    "customer" : "Peter Wong",
    "changeEvent" : "RETIREMENT",
    "status" : "Working on it"
  }, {
    "id" : "8255566264",
    "email" : "pwong@gmail.com",
    "customer" : "Peter Wong",
    "changeEvent" : "RETIREMENT",
    "status" : "Working on it"
  } ]
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

