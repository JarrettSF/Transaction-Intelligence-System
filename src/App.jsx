transactions = [
    {"id": "T1001", "customer": "Ava", "category": "Electronics", "amount": 249.99, "status": "completed"},
    {"id": "T1002", "customer": "Liam", "category": "Clothing", "amount": 89.50, "status": "completed"},
    {"id": "T1003", "customer": "Emma", "category": "Groceries", "amount": 45.75, "status": "pending"},
    {"id": "T1004", "customer": "Noah", "category": "Electronics", "amount": 599.99, "status": "completed"},
    {"id": "T1005", "customer": "Ava", "category": "Groceries", "amount": 32.40, "status": "completed"},
    {"id": "T1006", "customer": "Sophia", "category": "Clothing", "amount": 120.00, "status": "refunded"},
    {"id": "T1007", "customer": "Liam", "category": "Electronics", "amount": 349.99, "status": "completed"},
    {"id": "T1008", "customer": "Mason", "category": "Groceries", "amount": 67.25, "status": "completed"},
    {"id": "T1009", "customer": "Emma", "category": "Clothing", "amount": 75.00, "status": "completed"},
    {"id": "T1010", "customer": "Noah", "category": "Groceries", "amount": 28.99, "status": "pending"},
    {"id": "T1011", "customer": "Ava", "category": "Electronics", "amount": 899.99, "status": "completed"},
    {"id": "T1012", "customer": "Sophia", "category": "Groceries", "amount": 54.30, "status": "completed"},
    {"id": "T1013", "customer": "Mason", "category": "Clothing", "amount": 149.99, "status": "completed"},
    {"id": "T1014", "customer": "Liam", "category": "Groceries", "amount": 38.50, "status": "refunded"},
    {"id": "T1015", "customer": "Emma", "category": "Electronics", "amount": 429.99, "status": "completed"},
    {"id": "T1016", "customer": "Noah", "category": "Clothing", "amount": 95.00, "status": "completed"},
    {"id": "T1017", "customer": "Ava", "category": "Clothing", "amount": 110.00, "status": "pending"},
    {"id": "T1018", "customer": "Sophia", "category": "Electronics", "amount": 699.99, "status": "completed"},
    {"id": "T1019", "customer": "Mason", "category": "Groceries", "amount": 82.75, "status": "completed"},
    {"id": "T1020", "customer": "Liam", "category": "Clothing", "amount": 159.99, "status": "completed"},
    {"id": "T1021", "customer": "Emma", "category": "Groceries", "amount": 41.25, "status": "refunded"},
    {"id": "T1022", "customer": "Noah", "category": "Electronics", "amount": 799.99, "status": "completed"},
    {"id": "T1023", "customer": "Sophia", "category": "Clothing", "amount": 135.50, "status": "completed"},
    {"id": "T1024", "customer": "Mason", "category": "Electronics", "amount": 529.99, "status": "pending"},
    {"id": "T1025", "customer": "Ava", "category": "Groceries", "amount": 62.80, "status": "completed"},
    {"id": "T1026", "customer": "Liam", "category": "Electronics", "amount": 459.99, "status": "completed"},
    {"id": "T1027", "customer": "Emma", "category": "Clothing", "amount": 89.99, "status": "completed"},
    {"id": "T1028", "customer": "Noah", "category": "Groceries", "amount": 73.40, "status": "completed"},
    {"id": "T1029", "customer": "Sophia", "category": "Electronics", "amount": 899.50, "status": "refunded"},
    {"id": "T1030", "customer": "Mason", "category": "Clothing", "amount": 199.99, "status": "completed"},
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
// returns highest spending customers name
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

// returns the id of duplicate transactions in list
function listed_duplicates(transactions){

let duplicates = {

}

let dupes = [];

for (let i = 0; i < transactions.length; i++){

if (!(transactions[i]["id"]) in duplicates)){

    duplicates[transactions[i]["id"]] = 1;
}

else {
    duplicates[transactions[i]["id"]] += 1;
}

}

for (let duplicate in duplicates){

if (duplicates[duplicate] > 1){

dupes.push(duplicate);

}

}

return dupes

}
