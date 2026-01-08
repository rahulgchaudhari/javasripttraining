let testresult="Failed";

/*if(testresult== "Passed"){
    console.log("test get passed");
}else if(testresult=="Failed"){
    console.log("test is failed");
}else if(testresult=="skipped"){
    console.log("test get skipped");
}else {
    console.log("unkown status");
}
*/


switch(testresult){
      case "passed":
      console.log("the test get passed");
      break;
      case "Failed":
      console.log("the test get failed");
      break;
      case "skipped":
      console.log("the test get skipped");
      break;
      default:
      console.log("unkown status")    
}
