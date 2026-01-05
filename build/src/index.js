import 'dotenv/config';
const apiKey = process.env.ANTHROPIC_API_KEY;
if (!apiKey) {
    console.error('ANTHROPIC_API_KEY is not set in .env file');
    process.exit(1);
}
console.log('Anthropic API Key loaded successfully');
