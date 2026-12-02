const input = document.getElementById("input");

let ReverseString = (word) => word.split("").reverse().join("");

let check = () => {
  const value = input.value;
  const reverseString = ReverseString(value);

  if (reverseString === value) {
    alert("Palindrome");
  } else {
    alert("Not Palindrome.");
  }

  input.value = "";
};
