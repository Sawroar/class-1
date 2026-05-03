//typle Alias
type User={id:number;name:{
        firstName:string;
        lastName:string;
    },
    gender:string;
    contactNo:string;
    address:{
        division:string;
        city:string;
    }}

// type alias used in user 
const user:User={
    id:1,
    name:{firstName:"Noyon",
        lastName:"khan"
    },
    gender:"male",
    contactNo:"019",
    address:{
        division:"chittagong",
        city:"chattogram"
    }
}
// normal type implicite in user1 and user2
const user1:{
    id:number;name:{
        firstName:string;
        lastName:string;
    },
    gender:string;
    contactNo:string;
    address:{
        division:string;
        city:string;
    }
}={
    id:2,
    name:{firstName:"Sawroar",
        lastName:"khan"
    },
    gender:"male",
    contactNo:"018",
    address:{
        division:"Dhaka",
        city:"Dhaka"
    }
}

// typle ailas in fuction
type AddFuction=(num1:number,num2:number)=>number

const add:AddFuction=(num1,num2)=> num1+num2