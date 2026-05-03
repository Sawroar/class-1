type Employee={
    id:string;
    name:string;
    phoneNo:string;
}
type Manager={
    designation:string;
    teamsize:number;
}
type EmployeeManager= Employee& Manager

const chowdhuryShaheb:EmployeeManager={
    id:"123",
    name:"noyon",
    phoneNo:"019",
designation:"manager",
teamsize:20
}