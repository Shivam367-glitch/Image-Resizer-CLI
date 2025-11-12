import sharp from "sharp";
import path from "path";
import inquirer from "inquirer";
const prompt=inquirer.createPromptModule();

prompt([
  {
    type: "input",  
    name: "inputPath",
    message: "Enter the path to the image file:",
   required: true
  },{
    type: "number",
    name: "quality",
    message: "Enter the quality (1-100, default 80):",
    default: 80,
  }
]).then(answers => {
  const inputPath = answers.inputPath;
  const outputPath = "compressed-" + path.basename(inputPath);
  const quality = answers.quality;

sharp(inputPath)
  .jpeg({ quality: quality }) // reduce quality to 60%
  .toFile(outputPath)
  .then(() => console.log(`✅ Image compressed: ${outputPath}`))
  .catch(err => console.error(err));
}).catch(error => {
  console.error("Error during prompting:", error);
});
