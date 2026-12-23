function pigLatin(input) {
  const p = document.createElement("p");
  const words = input.split(" ");
  let vowels = ["a", "e", "i", "o", "u"];
  for (let i = 0; i < words.length; i++) {
    const word = words[i].toLowerCase();
    const firstCharacter = word[0];
    const isFirstVowel = vowels.includes(firstCharacter);
    if (isFirstVowel) {
      //if Vowel
      p.append(word + "way");
    } else {
      //if Consonant
      const consonants = [];
      for (let i = 0; i < word.length; i++) {
        const currentCharacter = word[i];
        const isConsonant = !vowels.includes(currentCharacter);
        if (isConsonant) {
          consonants.push(currentCharacter);
        } else {
          break;
        }
      }
    }
  }
}