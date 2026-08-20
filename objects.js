// 1. Using dot and bracket notation, modify the existing object values to replace the information with your own

var me = {
    'name': 'Jake Overall',
    'age': 29,
    'hair color': 'brown'
};
me.name = "Martin Javier Bronzino";
me.age = 25;
me['hair color']= 'brown';


// 2. Iterate over the object to console.log the property or key names
for(const prop in me){
    console.log(me[prop]);
}
