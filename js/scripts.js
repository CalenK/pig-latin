function pigLatin(input) {
  const p = document.createElement("p");
  let lowCase = ["a", "e", "i", "o", "u"];
  let upCase = ["A", "E", "I", "O", "U"];
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    const lowerVowel = lowCase.includes(c);
    const upperVowel = upCase.includes(c);
    if (lowerVowel || upperVowel === true) {
      p.append(input + "way");
      console.log(p);
    }
  }
}