ProofPay
Proof of payment, verified on-chain.
ProofPay turns any Stellar transaction hash into a clean, professional receipt that anyone can re-verify with a link or a QR code. Receipts are fetched live from the Stellar network, so they cannot be faked or edited.
Live demo: https://proofpay-stellar-rec-7quz.bolt.host
Network: Stellar testnet (data from the Horizon API at https://horizon-testnet.stellar.org)
Why ProofPay
In Nigeria and many other places, people prove payment with a screenshot from a bank or wallet app. Screenshots can be edited, and they only make sense inside one company's app. ProofPay gives small shops, freelancers and online sellers a receipt backed by the blockchain: anyone can open the link or scan the QR code and check the payment themselves, with no account and no app.
Features
• Paste a 64-character Stellar transaction hash and generate a receipt
• Live lookup from the Stellar testnet Horizon API
• Big, clear amount with the receiver's shortened address
• Status, ledger number, date and time, memo, sender, receiver and network fee (shown in XLM)
• Verified on Stellar badge when the transaction is found and successful
• Shareable receipt link and a Scan to verify QR code on every receipt
• Share Receipt button (device share sheet on phones, copy link on desktop)
• Optional business name and note on the receipt, with a clear line that these details are provided by the issuer and are not verified on-chain
• Print or save as PDF
• Clear error messages for invalid, missing or failed transactions
• Mobile friendly design
How it works
1.  Someone makes a payment on Stellar.
2.  The seller pastes the transaction hash into ProofPay, and optionally adds a business name and note.
3.  ProofPay fetches the transaction from Horizon and builds a receipt at a link like /receipt/HASH.
4.  The buyer or anyone else opens the link or scans the QR code and ProofPay re-checks the payment on the network.
Example transaction (testnet)
Try this real testnet payment of 10 XLM:
6fca41c4b005c563ba3f21d6be5e9b03d40f942fa87b2da8c7b07c69510a4c10
Open this link to see its receipt:
https://proofpay-stellar-rec-7quz.bolt.host/receipt/6fca41c4b005c563ba3f21d6be5e9b03d40f942fa87b2da8c7b07c69510a4c10
Run it locally
You need Node.js (LTS version) installed.
git clone https://github.com/Tochi006/ProofPay-Stellar.git
cd ProofPay-Stellar
npm install
npm run dev
Then open the address shown in your terminal, usually http://localhost:5173.
Make your own test transaction
1.  Open the Stellar Laboratory at https://lab.stellar.org and set the network to Testnet.
2.  Under Account, generate two keypairs and fund both with Friendbot.
3.  Under Transactions, build a Payment from the first account to the second, sign it and submit it.
4.  Copy the transaction hash from the result and paste it into ProofPay.
Built with
• React and TypeScript
• Vite and Tailwind CSS
• Stellar Horizon API (testnet)
• Built for the Stellar Hacks: Full Orbit hackathon
Notes
ProofPay verifies the payment itself from on-chain data. The optional business name and note are labels added by whoever creates the link, so they are shown with a notice that they are not verified on-chain.
