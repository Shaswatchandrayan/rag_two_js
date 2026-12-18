import { retrieveRelevantChunks } from './src/retriever.js';
import { askGemini } from './src/llm.js';

async function runQuery(question) {
  console.log(`\n----------------------------------------`);
  console.log(`Question: "${question}"`);
  console.log(`----------------------------------------`);

  const { chunks, sources } = await retrieveRelevantChunks(question, 4);
  console.log(`Retrieved ${chunks.length} chunk(s) from: ${sources.join(', ') || '(none)'}`);

  const answer = await askGemini(question, chunks);

  console.log(`\nAnswer:`);
  console.log(answer);
  console.log(`\nSources:`);
  if (sources.length > 0) {
    sources.forEach((src) => console.log(`- ${src}`));
  } else {
    console.log(`(None)`);
  }
}

async function main() {
  // Test 1: In-context factual question
  await runQuery("Who is the lead life support officer?");

  // Test 2: In-context technical specification question
  await runQuery("What is the oxygen recovery efficiency of Project Nova?");

  // Test 3: Out-of-context question (should trigger fallback reply)
  await runQuery("What is the capital of Australia?");
}

main().catch((err) => {
  console.error('Test error:', err);
  process.exit(1);
});

