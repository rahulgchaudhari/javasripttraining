//count the total cases passed, filed and skiiped

let testCases=["passed","failed","passed","failed","skipped"]

let passcount=0;
let failedcount=0;
let skippedcount=0;

for(let test1 of testCases)
{
if (test1==="passed"){
    passcount++
}else if(test1==="failed"){
    failedcount++
}else if(test1==="skipped"){
    skippedcount++
}
}

console.log("total passed test cases :"+ passcount);
console.log("total failed test cases :"+ failedcount);
console.log("total skipped test cases :"+ skippedcount);
console.log("total number of test cases :"+ testCases.length);
console.log("percentage passed test cases :"+ (passcount/testCases.length)*100 + "%");
console.log("percentage passed test cases :"+ (failedcount/testCases.length)*100+ "%");
console.log("percentage passed test cases :"+ (skippedcount/testCases.length)*100+ "%");

