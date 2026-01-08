let statuscode="503";

switch(statuscode){
    case "200":
      console.log("the success status code");
      break;
    case "400":
        console.log("the bad request");
        break;
    case "401":
        console.log("unauthorised");
        break;
    case "402":
        console.log("forbidden");
        break;
    case "500":
        console.log("server error");
        break;
    default:
        console.log("unknown status code");

}