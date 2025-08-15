const Token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
console.log(Token,";;")
export default Token;