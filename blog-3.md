Generics : basically generic is a feature which is used to stablish dynamically-generalise-type for functions , objects and others.


here is a practical use case of generics for a function 
const getElement = <T>(items: T[]): T[] => {
    return items;
}
const numberElements = getElement<number>([10, 20, 30]);
const stringElements = getElement<string>(["A", "B", "C"]);

console.log(numberElements);
console.log(stringElements);

we can easily say that , genrics makes code more dynamically-generalise-type and reuseable