console.log("this is console msg in javascript");
console.error("this is an error");
console.warn("warning message");
console.info("information messages");
console.debug("debugging details");
 const students = [
    {sname : "deeps", Grade: "A"},
    {sname : "raja", Grade: "C"},
 ];

 console.table(students);
 console.group("group logs");
 console.log(message-1);
 console.log(message-2);
 console.groupEnd();

 console.groupCollapsed("collapsed group");
 console.log("messgae inside collapsed group");
 console.groupEnd();

 let isAdult = false;
 console.assert(isAdult, "this person is not adult!...");