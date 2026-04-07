let userId: (string | number) = 100;
userId = "executeTest";
userId = "Test 100";

console.log(userId);


function getUserInfo(customerId: (string | number)){
    if(typeof(customerId) === 'number'){
        return customerId+"_Jahan";
    }else{
        return -1;
    }
}



 console.log( getUserInfo(1000));