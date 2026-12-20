transactions = [
    {"id": "T1001", "customer": "Ava", "category": "Electronics", "amount": 249.99, "status": "completed"},
    {"id": "T1002", "customer": "Liam", "category": "Office", "amount": 89.50, "status": "completed"},
    {"id": "T1003", "customer": "Ava", "category": "Electronics", "amount": 129.99, "status": "pending"},
    {"id": "T1004", "customer": "Noah", "category": "Furniture", "amount": 450.00, "status": "completed"},
    {"id": "T1005", "customer": "Mia", "category": "Office", "amount": 35.00, "status": "refunded"},
    {"id": "T1006", "customer": "Liam", "category": "Electronics", "amount": 199.99, "status": "completed"},
    {"id": "T1007", "customer": "Zoe", "category": "Furniture", "amount": 275.00, "status": "pending"},
    {"id": "T1008", "customer": "Noah", "category": "Office", "amount": 120.00, "status": "completed"},
    {"id": "T1009", "customer": "Mia", "category": "Electronics", "amount": 79.99, "status": "completed"},
    {"id": "T1010", "customer": "Ava", "category": "Furniture", "amount": 310.00, "status": "completed"}
]

//returns transaction totals, and identifies how many were completed versus pending or refunded
function calculate(transactions){

let final_calculations = {
    total: 0,
    completed: 0,
    pending: 0,
    refunded: 0
}

for (let i = 0; i < transactions.length; i++){

final_calculations.total++;

if (transactions[i]["status"] === "completed"){
    final_calculations.completed++
}

else if (transactions[i]["status"] === "pending"){
    final_calculations.pending++;
}

else if (transactions[i]["status"] === "refunded"){
    final_calculations.refunded++;
}

}

return final_calculations

}

//returns an analysis based on total revenue, average, highest, and lowest revenue
function analyze_revenue(transactions){

if (transactions === null){
    return null
}

let final_revenue = {

total_revenue: 0,
average_transaction: 0,
highest_transaction: 0,
lowest_transaction: 0

}

let count = 0;


for (let i = 0; i < transactions.length; i++){


if (transactions[i]["status"] === "completed"){

if (count === 0){

final_revenue.highest_transaction = transactions[i]["amount"];
final_revenue.lowest_transaction = transactions[i]["amount"];

}

count++;

final_revenue.total_revenue += transactions[i]["amount"];

if (final_revenue.highest_transaction < transactions[i]["amount"]){
final_revenue.highest_transaction = transactions[i]["amount"];
}

if (final_revenue.lowest_transaction > transactions[i]["amount"]){
final_revenue.lowest_transaction = transactions[i]["amount"];
}

}

}

if (count === 0){
    return null
}

final_revenue.average_transaction = final_revenue.total_revenue / count;

return final_revenue

}

//returns an object containing completed revenue grouped by category
function analyze_categories(transactions){

    if (transactions === null){
        return 0;
    }

    let categories = {};

    for (let i = 0; i < transactions.length; i++){

     if (transactions[i]["status"] === "completed"){

    if (!(transactions[i]["category"] in categories)){
                categories[transactions[i]["category"]] = 0;
            }

    categories[transactions[i]["category"]] += transactions[i]["amount"];

        }
    }

    return categories;
}
//returns customers and what they have spent and also returns the highest buyer and their name
function analyze_customers(transactions){

if (transactions === null){
    return null
}

let results = {
    
   unique_customers: {

   },

   highest_buyer: {

    name: " ",
    high: 0

   }

};

for (let i = 0; i < transactions.length; i++){

if (!(transactions[i]["customer"] in results.unique_customers)){

    results.unique_customers[transactions[i]["customer"]] = 0;
    
}

if (transactions[i]["status"] === "completed"){

results.unique_customers[transactions[i]["customer"]] += transactions[i]["amount"];

if (results.unique_customers[transactions[i]["customer"]] > results.highest_buyer.high){
     results.highest_buyer.high = results.unique_customers[transactions[i]["customer"]];
     results.highest_buyer.name = transactions[i]["customer"];

    }

}

}
 
return results

}

//returns records matching conditions set by the caller
function shot_caller(transactions, status){

    if ( transactions === null ){
    return null
}

   let data_set = []

for (let i = 0; i < transactions.length; i++){

if (transactions[i]["status"] === status){

    data_set.push(transactions[i]);

}

}

return data_set

}

function spending_analysi(transactions){

if (transactions === null){
    return null
}

let persons = {


}
for (let i = 0; i < transactions.length; i++){


if (transactions[i]["status"] === "completed"){

if (!(transactions[i]["customer"] in persons)){

    persons[transactions[i]["customer"]] = {
                    revenue: transactions[i]["amount"],
                    total: 1
                 }}

                 else {
                    persons[transactions[i]["customer"]]["revenue"] += transactions[i]["amount"]
                    persons[transactions[i]["customer"]]["total"] +=1
                }}
}


for (person in persons){

persons[person]["average"] =  persons[person]["revenue"] / persons[person]["total"];
}

let highest = 0;
let name = null;

for (person in persons){

if ( persons[person]["revenue"] > highest){
    highest = persons[person]["revenue"];
    name = person;

}}
return name
        }



