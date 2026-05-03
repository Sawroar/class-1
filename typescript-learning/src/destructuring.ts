//object destructuring
//array destructuring

const  user= {id:124,
    name:{firtName:"Noyon",
        middleName:"Hosssain",
        lastName:"sawroare"
    },
    gender:"male",
    favouriteColor:"Yellow",
}
// const myFavouriteColor=user.favouriteColor

// const {favouriteColor}=user
// const {favouriteColor:myFavouriteColor}=user //name Alias
// const {favouriteColor,name:{middleName}}=user 
const {favouriteColor,name:{middleName:myMiddleName}}=user // Name Alius of Middlename

// console.log(myFavouriteColor)
console.log(myMiddleName)

const friends=["rahim","karim","Jalil"]

// const [A,B,C]=friends
const [,myBestFirend,C]=friends
// const [,,myBestFirend]=friends
console.log(myBestFirend)