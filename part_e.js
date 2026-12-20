let transactions = [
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

console.log(shot_caller(transactions, "refunded"));