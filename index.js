import { ChatOllama } from "@langchain/ollama";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import chalk from "chalk";
import { CommaSeparatedListOutputParser } from "@langchain/core/output_parsers";

const chatModel = new ChatOllama({ baseUrl: 'http://localhost:11434', model: 'mistral', temperature: 0}); // temperature: 0 to get the same anwer.

let input = [ new SystemMessage("Translate the following to French") 
            , new HumanMessage("Hello! How are you") ];

// console.log(chalk.yellow(input[1].content)); // human message
// let aiResponse = await chatModel.invoke(input);
// console.log(chalk.green(aiResponse.content));

// Another way to create the messages
// input = [   {role: "system", content: "Answer the following question in a simple terms and make it short"},
//             {role: "user", content: "Why chicken can not fly even if they have wings"} ];
// console.log(chalk.yellow(input[1].content)); // human message
// aiResponse = await chatModel.invoke(input);
// console.log(chalk.green(aiResponse.content));

// console.log(chalk.yellow(input[1].content)); // human message
// aiResponse = await chatModel.invoke(input);
// console.log(chalk.green(aiResponse.content));


// input = [ {role: "user", content: "Explain why Vancouver gets so much rain"} ];
// let stream = await chatModel.stream(input);
// for await (const chunk of stream) {
//     process.stdout.write(chalk.cyan(chunk.content));
// }

// Using Prompt Template
let promptTemplate = ChatPromptTemplate.fromMessages( 
    [ // takes an array of messages (array)
        ["system", "Translate the following from English into {language}" ],
        ["user", "{text}" ]
    ]
);

let aiResponse = await promptTemplate.pipe(chatModel).invoke( { "language": "german", "text": "How are you?" });

console.log(chalk.green(aiResponse.content));

// Using Parser
promptTemplate = ChatPromptTemplate.fromTemplate("Provide 5 synonyms for the word {word} comma separated");
const parser = new CommaSeparatedListOutputParser();

let chain = promptTemplate.pipe(chatModel).pipe(parser);

const response = await chain.invoke({word: "kind"});
console.log(response);


