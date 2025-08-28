import { ImapFlow } from "imapflow";

const client = new ImapFlow({
    host: "imap.gmail.com",
    port: 993,
    secure: true,
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
    },
    logger: false
});

async function run() {
    await client.connect();

    let lock = await client.getMailboxLock("INBOX");
    try {
        for await (let msg of client.fetch("1:5", { envelope: true, source: true })) {
            console.log({ msg });
            // console.log(`De: ${msg.envelope.from[0].address}, Asunto: ${msg.envelope.subject}`);

            const emailText = msg.source.toString();
            console.log(emailText);
        }
    } finally {
        lock.release();
    }

    await client.logout();
}

run().catch(console.error);
