const formatValue = (
  value: string | number | boolean,
): string | number | boolean => {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  if (typeof value === 'number') {
    return value * 10;
  }
  return !value;
};




const getLength = (value: string | unknown[]): number => {
  if (typeof value === 'string') {
    return value.length;
  }
  if (Array.isArray(value)) {
    return value.length;
  }
  throw new Error('Unsupported value type');
};



class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}






const filterByRating = (
  items: { title: string; rating: number }[],
): { title: string; rating: number }[] =>
  items.filter((item) => item.rating >= 4);





const filterActiveUsers = (
  users: { id: number; name: string; email: string; isActive: boolean }[],
): { id: number; name: string; email: string; isActive: boolean }[] =>
  users.filter((user) => user.isActive);
  





interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (book: Book): void => {
  const availability = book.isAvailable ? 'Yes' : 'No';
  console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`);
};






const getUniqueValues = (
  firstArray: (string | number)[],
  secondArray: (string | number)[],
): (string | number)[] => {
  const uniqueValues: (string | number)[] = [];

  for (let i = 0; i < firstArray.length; i += 1) {
    let exists = false;
    for (let j = 0; j < uniqueValues.length; j += 1) {
      if (uniqueValues[j] === firstArray[i]) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      uniqueValues.push(firstArray[i]);
    }
  }

  for (let i = 0; i < secondArray.length; i += 1) {
    let exists = false;
    for (let j = 0; j < uniqueValues.length; j += 1) {
      if (uniqueValues[j] === secondArray[i]) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      uniqueValues.push(secondArray[i]);
    }
  }

  return uniqueValues;
};





const calculateTotalPrice = (
  products: { name: string; price: number; quantity: number; discount?: number }[],
): number => {
  if (products.length === 0) {
    return 0;
  }

  return products
    .map((product) => {
      const totalPrice = product.price * product.quantity;
      if (typeof product.discount === 'number' && product.discount > 0) {
        const discountAmount = totalPrice * (product.discount / 100);
        return totalPrice - discountAmount;
      }
      return totalPrice;
    })
    .reduce((sum, current) => sum + current, 0);
};

