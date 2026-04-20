const questionBankData = [
    {
        "assignment": "Assignment 1",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following statements is true regarding the foundational concepts of blockchain and cryptography?",
                "options": {
                    "a": "Decentralization in blockchain ensures that a single authority controls the network for higher efficiency.",
                    "b": "SHA-256 is a cryptographic hash function widely used in blockchain due to its fixed output size and collision resistance.",
                    "c": "A hash chain is a sequence of cryptographic keys used to decode blockchain data.",
                    "d": "Cryptographic hash ensures that the blockchain data cannot be read by anyone outside the network."
                },
                "answer": "(b)"
            },
            {
                "question_number": 2,
                "question_text": "Consider the following input string: \"Hello World\". You apply SHA-256 to this string. Then, you change the input to \"Hello World!\" (added an exclamation mark) and apply SHA-256 again. Which statement describes the relationship between the two output hashes?",
                "options": {
                    "a": "The two hashes will be identical.",
                    "b": "The second hash will be the same as the first, plus a few extra bits at the end.",
                    "c": "The two hashes will be completely different and uncorrelated.",
                    "d": "The second hash will be exactly 8 bits longer than the first."
                },
                "answer": "(c)"
            },
            {
                "question_number": 3,
                "question_text": "A blockchain network uses SHA-256 for its hashing process. If it takes $10^{-6}$ seconds to compute a single SHA-256 hash, how long would it take (approximately) to compute $2^{128}$ hashes for a collision attack?",
                "options": {
                    "a": "$10^{10}$ years",
                    "b": "$10^{15}$ years",
                    "c": "$10^{20}$ years",
                    "d": "$10^{25}$ years"
                },
                "answer": "(d)"
            },
            {
                "question_number": 4,
                "question_text": "In a decentralized distributed system with 100 participants, which of the following statements is true regarding trust and communication?",
                "options": {
                    "a": "At least 50 participants must trust each other for the system to function.",
                    "b": "A central body governing communication among all 100 participants is mandatory.",
                    "c": "Participants may or may not trust each other, as the system ensures integrity using cryptographic protocols and agreement through consensus protocols.",
                    "d": "All the 100 participants must trust each other."
                },
                "answer": "(c)"
            },
            {
                "question_number": 5,
                "question_text": "A blockchain network achieves an average block generation time of 5 minutes under normal conditions. However, due to scheduled maintenance, the network's hash rate is reduced by 50% for 4 hours daily. If the network operates for 12 hours in total (including the maintenance period), how many blocks will be added to the blockchain?",
                "options": {
                    "a": "120",
                    "b": "200",
                    "c": "216",
                    "d": "240"
                },
                "answer": "(a)"
            },
            {
                "question_number": 6,
                "question_text": "Where are the transaction logs stored in a blockchain network?",
                "options": {
                    "a": "In a centralized SQL database.",
                    "b": "On an immutable ledger controlled by a central authority.",
                    "c": "In metadata tables on each peer.",
                    "d": "In the distributed ledger of each peer across the network."
                },
                "answer": "(d)"
            },
            {
                "question_number": 7,
                "question_text": "An attacker wants to find a collision in a cryptographic hash function with a 128-bit output. What is the approximate number of hash operations required to succeed?",
                "options": {
                    "a": "$2^{64}$",
                    "b": "$2^{256}$",
                    "c": "$2^{128}$",
                    "d": "$0.5\\times2^{128}$"
                },
                "answer": "(a)"
            },
            {
                "question_number": 8,
                "question_text": "Which of the following statements accurately describes a blockchain?",
                "options": {
                    "a": "A centralized database where data is stored on a single server.",
                    "b": "A distributed ledger where data is stored across multiple nodes and is immutable.",
                    "c": "A system that only stores cryptocurrency transaction data on a single node.",
                    "d": "A network that uses a single user to control access and updates to the data."
                },
                "answer": "(b)"
            },
            {
                "question_number": 9,
                "question_text": "A centralized database processes transactions at 10,000 TPS (Transactions Per Second). You decide to move this system to a decentralized blockchain to increase trust. Which of the following is the most likely outcome regarding performance and control?",
                "options": {
                    "a": "Throughput increases, and a single authority retains control.",
                    "b": "Throughput decreases, and control is distributed among peers.",
                    "c": "Throughput remains the same, but data becomes mutable.",
                    "d": "Throughput increases, and data becomes encrypted."
                },
                "answer": "(b)"
            },
            {
                "question_number": 10,
                "question_text": "Which of the following describes the avalanche effect in a cryptographic hash function?",
                "options": {
                    "a": "Given the same input, the hash function returns a different hash 99.99% of the time.",
                    "b": "It takes $10^{5}$ attempts to reverse-engineer the original message from the hash.",
                    "c": "A small change in the input causes a drastic change in the hash, flipping nearly all the bits.",
                    "d": "The hash function always returns the same hash for the same input."
                },
                "answer": "(c)"
            }
        ]
    },
    {
        "assignment": "Assignment 2",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Alice employs the RSA cryptosystem with the prime numbers $p=11$ and $q=17$ to derive her public and private keys. Given that her public key is $e=13$, what is her corresponding private key d?",
                "options": {
                    "a": "71",
                    "b": "155",
                    "c": "37",
                    "d": "129"
                },
                "answer": "(c)"
            },
            {
                "question_number": 2,
                "question_text": "Bob receives a secure package from Alice, which was encrypted for confidentiality and digitally signed for integrity. To read the message and verify its origin, which keys must Bob use, and in what capacity?",
                "options": {
                    "a": "Bob uses Alice's Public Key to decrypt the message and Bob's Private Key to verify the signature.",
                    "b": "Bob uses Bob's Private Key to decrypt the message and Alice's Public Key to verify the signature.",
                    "c": "Bob uses Bob's Public Key to decrypt the message and Alice's Private Key to verify the signature.",
                    "d": "Bob uses Alice's Private Key to decrypt the message and Bob's Public Key to verify the signature."
                },
                "answer": "(b)"
            },
            {
                "question_number": 3,
                "question_text": "Which statement best captures non-repudiation in blockchain transactions enabled by digital signatures?",
                "options": {
                    "a": "Anyone can change a signed transaction without detection.",
                    "b": "The sender can later deny authoring the transaction even if it's signed.",
                    "c": "The sender cannot plausibly deny authoring the transaction, and others can verify the origin.",
                    "d": "Digital signatures hide the transaction contents from all nodes."
                },
                "answer": "(c)"
            },
            {
                "question_number": 4,
                "question_text": "In a typical blockchain transaction flow, what does verifying Alice's signature using Alice's public key ensure?",
                "options": {
                    "a": "The message is encrypted for Alice only",
                    "b": "The message definitely remained confidential on the network",
                    "c": "The transaction was authorized by Alice and was not altered after signing",
                    "d": "The miners will include the transaction in the next block for sure"
                },
                "answer": "(c)"
            },
            {
                "question_number": 5,
                "question_text": "Consider 8 data points labeled 1 to 8. The post-order traversal of the Merkle Tree is provided as follows (where 1 represents the hash of data point 1, 56 denotes the combined hash of 5 and 6, and so on):",
                "options": {
                    "a": "{12345678, 1234, 12, 1, 2, 34, 3, 4, 5678, 56, 5, 6, 78, 7, 8}",
                    "b": "{1, 2, 12, 3, 4, 34, 1234, 5, 6, 56, 7, 8, 78, 5678, 12345678}",
                    "c": "{1, 12, 2, 3, 34, 4, 1234, 5, 56, 6, 7, 78, 8, 5678, 12345678}",
                    "d": "{12, 1, 2, 34, 3, 4, 1234, 56, 5, 6, 78, 7, 8, 5678, 12345678}"
                },
                "answer": "(b)"
            },
            {
                "question_number": 6,
                "question_text": "In the Bitcoin Proof of Work (PoW) system, which field in the block header do miners constantly modify to find a hash that meets the difficulty target?",
                "options": {
                    "a": "Previous Block Hash",
                    "b": "Merkle Root",
                    "c": "Nonce",
                    "d": "Timestamp"
                },
                "answer": "(c)"
            },
            {
                "question_number": 7,
                "question_text": "Which option most clearly conflicts with the typical design goals of public cryptocurrencies?",
                "options": {
                    "a": "Open participation with peer-to-peer propagation",
                    "b": "Tamper-evident append-only ledger",
                    "c": "Central authority that can unilaterally reverse valid transactions",
                    "d": "Distributed validation through consensus"
                },
                "answer": "(c)"
            },
            {
                "question_number": 8,
                "question_text": "Which of the following accurately describes the role of Miners in the Bitcoin network?",
                "options": {
                    "a": "They are central authorities appointed by the Bitcoin Foundation to issue currency.",
                    "b": "They use Proof of Stake (PoS) to vote on valid transactions based on their coin wealth.",
                    "c": "They solve computational puzzles (Proof of Work) to validate transactions and secure the network in exchange for rewards.",
                    "d": "They primarily focus on encrypting user passwords to prevent hacking."
                },
                "answer": "(c)"
            },
            {
                "question_number": 9,
                "question_text": "In the context of the Bitcoin network, how do nodes resolve a temporary 'fork' (where two different valid blocks are found at roughly the same time)?",
                "options": {
                    "a": "They choose the block that contains the most transactions.",
                    "b": "They follow the \"Longest Chain\" rule (the chain with the most cumulative work).",
                    "c": "A central server decides which block is valid.",
                    "d": "Both blocks are discarded, and miners restart."
                },
                "answer": "(b)"
            },
            {
                "question_number": 10,
                "question_text": "In the context of blockchain distributed systems, what specific problem does the consensus algorithm (like Proof of Work) attempt to solve?",
                "options": {
                    "a": "The Data Storage Problem: Ensuring all nodes have infinite storage capacity.",
                    "b": "The Byzantine Generals Problem: Reaching agreement even when some participants may act maliciously or send conflicting information.",
                    "c": "The Latency Problem: Ensuring data travels at the speed of light between nodes.",
                    "d": "The Encryption Problem: Making sure no one can read the transaction details."
                },
                "answer": "(b)"
            }
        ]
    },
    {
        "assignment": "Assignment 3",
        "questions": [
            {
                "question_number": 1,
                "question_text": "If the current block reward for Bitcoin is 3.125 BTC, and the network remains calibrated so that a new block is found every 10 minutes on average, how much Bitcoin will be mined in a total 24-hour period?",
                "options": {
                    "a": "312.5 BTC",
                    "b": "450 BTC",
                    "c": "252 BTC",
                    "d": "900 BTC"
                },
                "answer": "(b)"
            },
            {
                "question_number": 2,
                "question_text": "What is a fundamental difference between a permissionless (public) blockchain and a permissioned blockchain?",
                "options": {
                    "a": "Permissioned blockchains do not use a distributed ledger.",
                    "b": "Permissionless blockchains require participants to prove their identity to a central authority before they can join the network.",
                    "c": "Permissioned blockchains utilize a gatekeeping mechanism that restricts the ability to validate transactions and update the ledger to a set of authorized nodes.",
                    "d": "Permissioned blockchains allow any user to participate in the consensus process without prior authorization."
                },
                "answer": "(c)"
            },
            {
                "question_number": 3,
                "question_text": "Which of the following combinations is correctly used to compute Bitcoin's current block hash?",
                "options": {
                    "a": "Previous block's hash, Merkle root, block reward, nonce, timestamp, and block size",
                    "b": "Previous block's hash, timestamp, nonce, Merkle root, difficulty bits, and block version",
                    "c": "Block creator's public key, Merkle root, timestamp, block reward, nonce, and difficulty level",
                    "d": "Previous block's hash, nonce, Merkle root, height, timestamp, and difficulty bits"
                },
                "answer": "(b)"
            },
            {
                "question_number": 4,
                "question_text": "Which of the following difficulty targets would make it most difficult for miners to find a valid block?",
                "options": {
                    "a": "000000000000000000000000000000000000000000000000000056789abcdef12",
                    "b": "00000000000000000000000000000000000000000000000002dfe34a1b2c3d55",
                    "c": "00000000000000000000000000000000000000000000000000000afc123987ab",
                    "d": "00000000000000000000000000000000000000000000000000000000000af467"
                },
                "answer": "(d)"
            },
            {
                "question_number": 5,
                "question_text": "In the Bitcoin, block identifier refers to",
                "options": {
                    "a": "SHA1 (128 bits) of the future block header",
                    "b": "Double SHA256 of the current block header",
                    "c": "Double SHA256 of the difficulty bits only",
                    "d": "Triple SHA256 of the future block header"
                },
                "answer": "(b)"
            },
            {
                "question_number": 6,
                "question_text": "If a Bitcoin block contains 64 transactions, how many hashing steps (Merkle path length) are required to verify the inclusion of a specific transaction without downloading the entire block?",
                "options": {
                    "a": "64",
                    "b": "32",
                    "c": "6",
                    "d": "12"
                },
                "answer": "(c)"
            },
            {
                "question_number": 7,
                "question_text": "In Bitcoin Script, the stack is shown from bottom to top, left to right. The current stack is: Bottom [x1, x2, x3] - Top. Which opcode will transform the stack into: Bottom [ x1, x3 ] Top",
                "options": {
                    "a": "OP_DROP",
                    "b": "OP_NIP",
                    "c": "OP_2DROP",
                    "d": "OP_DEPTH"
                },
                "answer": "(b)"
            },
            {
                "question_number": 8,
                "question_text": "If a Merkle tree is constructed from 16 transactions, what is the total number of hashes (nodes) in the entire tree, including the transaction hashes (leaves) and the Merkle root?",
                "options": {
                    "a": "32",
                    "b": "16",
                    "c": "31",
                    "d": "15"
                },
                "answer": "(c)"
            },
            {
                "question_number": 9,
                "question_text": "The \"Nonce\" field in the Bitcoin block header is 32 bits long. What is the maximum value a miner can test in the nonce field before needing to change other header fields (like the timestamp or extra nonce)?",
                "options": {
                    "a": "$2^{64}$ (approx $1.84\\times10^{19})$",
                    "b": "$2^{32}$ (approx 4 billion)",
                    "c": "$2^{256}$ (approx $1.15\\times10^{77})$",
                    "d": "1,000,000"
                },
                "answer": "(b)"
            },
            {
                "question_number": 10,
                "question_text": "What happens if the number of transactions in a Merkle tree is odd?",
                "options": {
                    "a": "The tree cannot be built",
                    "b": "Dummy (duplicate) hashes are added to adjust",
                    "c": "Transactions are left out of the block",
                    "d": "The Merkle root is ignored"
                },
                "answer": "(b)"
            }
        ]
    },
    {
        "assignment": "Assignment 4",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following scenarios describes a \"Soft Fork\" in the Bitcoin network?",
                "options": {
                    "a": "A protocol change where the new rules are stricter, making old blocks valid but new blocks potentially invalid to non-upgraded nodes.",
                    "b": "A divergence where the blockchain splits permanently into two incompatible chains (e.g., Bitcoin and Bitcoin Cash).",
                    "c": "A backward-compatible upgrade where non-upgraded nodes can still validate new blocks.",
                    "d": "A temporary split caused by two miners finding a block simultaneously."
                },
                "answer": "(c)"
            },
            {
                "question_number": 2,
                "question_text": "Suppose a miner initially receives 100 bitcoins as a reward for successfully mining a block at time Jan, 2009. The reward for mining a block is halved approximately every four years (or after every 210,000 blocks). Based on this halving process, which of the following statements are correct? (Please note that once the reward is halved, it will remain the same until four years have been completed or after every 210,000 blocks.)",
                "options": {
                    "a": "In Jan 2013, the miner will receive 50 bitcoins for adding a new block.",
                    "b": "In Jan 2018, the miner will receive 25 bitcoins for adding a new block.",
                    "c": "In Jan 2021, the miner will receive 12.5 bitcoins for adding a new block.",
                    "d": "In Jan 2024, the miner will receive 6.25 bitcoins for adding a new block."
                },
                "answer": "(a), (b), and (c)"
            },
            {
                "question_number": 3,
                "question_text": "In the absence of a central authority, why is the \"Longest Chain Rule\" crucial for preventing double-spending?",
                "options": {
                    "a": "It ensures that the chain with the most cumulative computational work is accepted as the single source of truth.",
                    "b": "It allows users to spend the same UTXO multiple times if the chain is long enough.",
                    "c": "It encrypts the transaction data so it cannot be copied.",
                    "d": "It ensures that the timestamp of every block is exactly 10 minutes apart. A centralized authority will be used to verify each transaction before it is added to the blockchain."
                },
                "answer": "(a)"
            },
            {
                "question_number": 4,
                "question_text": "In a permissionless blockchain like Bitcoin, which specific attack vector is mitigated by requiring a costly resource (like computing power in PoW) to participate in consensus?",
                "options": {
                    "a": "SQL Injection",
                    "b": "Sybil Attack",
                    "c": "Man-in-the-Middle Attack",
                    "d": "Phishing Ensuring that all participants trust a central authority"
                },
                "answer": "(b)"
            },
            {
                "question_number": 5,
                "question_text": "Which component in the block header serves as a \"fingerprint\" for all transactions included in that specific block?",
                "options": {
                    "a": "The Nonce",
                    "b": "The Previous Block Hash",
                    "c": "The Merkle Root",
                    "d": "The Miner's Public Key"
                },
                "answer": "(c)"
            },
            {
                "question_number": 6,
                "question_text": "Traditional distributed databases handle \"Crash Faults\" effectively. What specific, more complex class of faults is the Bitcoin blockchain designed to tolerate?",
                "options": {
                    "a": "Hardware Failures",
                    "b": "Network Latency",
                    "c": "Byzantine Faults",
                    "d": "Power Outages"
                },
                "answer": "(c)"
            },
            {
                "question_number": 7,
                "question_text": "Which of the following best describes Safety and Liveness in Bitcoin?",
                "options": {
                    "a": "Safety ensures transactions are irreversible, while Liveness ensures transactions are eventually added.",
                    "b": "Safety guarantees quick transaction confirmation, while Liveness prevents forks.",
                    "c": "Safety prevents double-spending, while Liveness speeds up block creation.",
                    "d": "Safety ensures blocks are always valid, while Liveness ensures no transaction delays."
                },
                "answer": "(a)"
            },
            {
                "question_number": 8,
                "question_text": "Mathematically, what is a miner attempting to do during Proof of Work (PoW)?",
                "options": {
                    "a": "Decrypt the previous block's signature.",
                    "b": "Find a nonce such that the hash of the block header is below the difficulty target.",
                    "c": "Sort all transactions in the mempool alphabetically.",
                    "d": "Calculate the private key of the Satoshi Nakamoto wallet."
                },
                "answer": "(b)"
            },
            {
                "question_number": 9,
                "question_text": "Before a miner begins the heavy computational work (hashing) to mine a new block, what must they typically do first?",
                "options": {
                    "a": "Broadcast their solution to the network.",
                    "b": "Construct a candidate block by selecting valid transactions from their memory pool.",
                    "c": "Wait for the next difficulty adjustment period.",
                    "d": "Shut down their node to save power."
                },
                "answer": "(b)"
            },
            {
                "question_number": 10,
                "question_text": "What is the theoretical consequence if a single mining pool obtains >50% of the network's hashrate (The 51% Attack)?",
                "options": {
                    "a": "They can steal funds from any user's wallet (e.g., transfer your BTC to them).",
                    "b": "They can change the maximum supply of Bitcoin to 42 million.",
                    "c": "They can reverse their own recent transactions (double spending) and block other transactions from confirming.",
                    "d": "They can shut down the internet connection of other miners."
                },
                "answer": "(c)"
            }
        ]
    },
    {
        "assignment": "Assignment 5",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following factors generally limit the scalability of permissionless blockchain consensus mechanisms?",
                "options": {
                    "a": "Requirement for a global agreement among nodes",
                    "b": "Centralized validator selection",
                    "c": "High communication and computation overhead",
                    "d": "Absence of cryptographic security"
                },
                "answer": "(a) and (c)"
            },
            {
                "question_number": 2,
                "question_text": "Which consensus mechanism relies on trusted hardware environments to ensure fairness in block proposer selection?",
                "options": {
                    "a": "Proof of Stake",
                    "b": "Proof of Burn",
                    "c": "Proof of Elapsed Time",
                    "d": "Practical Byzantine Fault Tolerance"
                },
                "answer": "(c)"
            },
            {
                "question_number": 3,
                "question_text": "Which of the following properties is a key advantage of stake-based (PoS) consensus mechanisms compared to computation-based (PoW) mechanisms?",
                "options": {
                    "a": "Complete elimination of forks",
                    "b": "Reduced energy consumption",
                    "c": "Guaranteed transaction finality",
                    "d": "Removal of the need for digital signatures"
                },
                "answer": "(b)"
            },
            {
                "question_number": 4,
                "question_text": "In a PoW-based blockchain system like Bitcoin, when two valid blocks are mined at the same time, which rule does the network primarily use to resolve the fork and identify the authoritative chain?",
                "options": {
                    "a": "Number of transactions in each block",
                    "b": "Total accumulated computational work (heaviest chain)",
                    "c": "Size of the blockchain ledger",
                    "d": "Time since genesis block creation"
                },
                "answer": "(b)"
            },
            {
                "question_number": 5,
                "question_text": "Which component of the Ethereum architecture ensures deterministic execution of smart contracts across all nodes?",
                "options": {
                    "a": "Ethereum Client",
                    "b": "Ethereum Virtual Machine",
                    "c": "Ethereum Wallet",
                    "d": "Ethereum Miner"
                },
                "answer": "(b)"
            },
            {
                "question_number": 6,
                "question_text": "Which of the following operations on Ethereum requires gas payment and inclusion in a block?",
                "options": {
                    "a": "Querying an account balance",
                    "b": "Reading a public contract variable",
                    "c": "Executing a state-modifying function",
                    "d": "Simulating contract execution locally"
                },
                "answer": "(c)"
            },
            {
                "question_number": 7,
                "question_text": "Which Ethereum transaction parameter ensures transaction ordering and prevents replay attacks for a given account?",
                "options": {
                    "a": "Gas",
                    "b": "Value",
                    "c": "Nonce",
                    "d": "Data"
                },
                "answer": "(c)"
            },
            {
                "question_number": 8,
                "question_text": "Which JSON-RPC method is used to retrieve the Ether balance of an Ethereum account?",
                "options": {
                    "a": "eth_call",
                    "b": "eth_getBalance",
                    "c": "eth_getTransactionByHash",
                    "d": "eth_sendTransaction"
                },
                "answer": "(b)"
            },
            {
                "question_number": 9,
                "question_text": "Which consensus mechanism requires participants to irreversibly destroy cryptocurrency to demonstrate long-term commitment to the network?",
                "options": {
                    "a": "Proof of Work (PoW)",
                    "b": "Proof of Burn (PoB)",
                    "c": "Proof of Stake (PoS)",
                    "d": "Proof of Elapsed Time (PoET)"
                },
                "answer": "(b)"
            },
            {
                "question_number": 10,
                "question_text": "Which of the following Ethereum unit relationships is CORRECT?",
                "options": {
                    "a": "1 Ether = $10^{9}$ Wei",
                    "b": "1 Gwei = $10^{9}$ Wei",
                    "c": "1 Ether = 10 Gwei",
                    "d": "1 Wei = $10^{-9}$ Ether"
                },
                "answer": "(b)"
            }
        ]
    },
    {
        "assignment": "Assignment 6",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following statements correctly describe safety and liveness in consensus protocols?",
                "options": {
                    "a": "Safety ensures that conflicting decisions never occur",
                    "b": "Liveness ensures that the system eventually makes progress",
                    "c": "Safety may be temporarily violated under network delays",
                    "d": "Liveness guarantees agreement under all possible network conditions"
                },
                "answer": "(a) and (b)"
            },
            {
                "question_number": 2,
                "question_text": "Which failure model is classical Paxos designed to tolerate?",
                "options": {
                    "a": "Byzantine faults",
                    "b": "Crash faults",
                    "c": "Arbitrary malicious behavior",
                    "d": "Network-level message tampering"
                },
                "answer": "(b)"
            },
            {
                "question_number": 3,
                "question_text": "A distributed system consists of 7 nodes operating under a Byzantine Fault Tolerance (BFT) model. What is the maximum number of Byzantine faulty nodes that can be tolerated while still achieving consensus?",
                "options": {
                    "a": "1",
                    "b": "2",
                    "c": "3",
                    "d": "4"
                },
                "answer": "(b)"
            },
            {
                "question_number": 4,
                "question_text": "Which of the following properties are typically associated with permissioned blockchain systems?",
                "options": {
                    "a": "Anonymous participation",
                    "b": "Identity management through a trusted authority",
                    "c": "Restricted transaction visibility to authorized participants",
                    "d": "No requirement for consensus"
                },
                "answer": "(b) and (c)"
            },
            {
                "question_number": 5,
                "question_text": "Why must any two majorities (quorums) in Paxos intersect in at least one common node?",
                "options": {
                    "a": "To ensure faster communication between nodes",
                    "b": "To guarantee safety by preventing two different values from being chosen",
                    "c": "To reduce network latency",
                    "d": "To eliminate the need for a coordinator"
                },
                "answer": "(b)"
            },
            {
                "question_number": 6,
                "question_text": "Which of the following characteristics distinguish Byzantine faults from crash faults?",
                "options": {
                    "a": "Byzantine faults may cause a node to send conflicting information to different nodes",
                    "b": "Crash faults allow a node to behave arbitrarily",
                    "c": "Byzantine faults involve arbitrary or malicious behavior",
                    "d": "Crash faults require digital signatures to detect"
                },
                "answer": "(a) and (c)"
            },
            {
                "question_number": 7,
                "question_text": "If fewer than a majority of acceptors respond during a Paxos round, which property of the protocol is affected?",
                "options": {
                    "a": "Safety",
                    "b": "Liveness",
                    "c": "Agreement validity",
                    "d": "Deterministic execution"
                },
                "answer": "(b)"
            },
            {
                "question_number": 8,
                "question_text": "In a Byzantine Fault Tolerant system, why is the requirement $n\\ge3f+1$ necessary to tolerate f Byzantine faults?",
                "options": {
                    "a": "To ensure faulty nodes can be isolated from the network",
                    "b": "To guarantee that the number of honest nodes exceeds faulty nodes by exactly one",
                    "c": "To ensure that any two decision quorums intersect in at least one honest node",
                    "d": "To eliminate the need for cryptographic authentication"
                },
                "answer": "(c)"
            },
            {
                "question_number": 9,
                "question_text": "What inefficiency in classic Paxos does Multi-Paxos primarily address?",
                "options": {
                    "a": "Inability to tolerate crash faults",
                    "b": "Repeated execution of the prepare phase for each proposed value",
                    "c": "Lack of quorum intersection",
                    "d": "Absence of agreement guarantees"
                },
                "answer": "(b)"
            },
            {
                "question_number": 10,
                "question_text": "Which of the following statements about roles in Paxos are correct?",
                "options": {
                    "a": "A single physical node can simultaneously perform the roles of Proposer, Acceptor, and Learner.",
                    "b": "Roles are permanently fixed once assigned",
                    "c": "Roles are dynamic and are not permanently tied to specific nodes.",
                    "d": "Only one Acceptor is required to reach a consensus in a network of five nodes."
                },
                "answer": "(a) and (c)"
            }
        ]
    },
    {
        "assignment": "Assignment 7",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following properties make PBFT suitable for enterprise blockchain environments?",
                "options": {
                    "a": "Deterministic transaction finality",
                    "b": "Anonymous validator participation",
                    "c": "Tolerance to Byzantine faults",
                    "d": "Dependence on computational mining"
                },
                "answer": "(a) and (c)"
            },
            {
                "question_number": 2,
                "question_text": "In Hyperledger Fabric, what is the primary role of the Membership Service Provider (MSP)?",
                "options": {
                    "a": "Mining new blocks",
                    "b": "Defining the rules for identity validation and managing the roles of participants.",
                    "c": "Executing smart contracts",
                    "d": "Ordering transactions"
                },
                "answer": "(b)"
            },
            {
                "question_number": 3,
                "question_text": "Which of the following conditions must hold in a Byzantine quorum system to ensure safety?",
                "options": {
                    "a": "Any two quorums must intersect in at least one correct (honest) replica",
                    "b": "Quorums may be completely disjoint to increase throughput",
                    "c": "Quorum size must equal exactly half of the network",
                    "d": "Faulty replicas must be able to form a standalone quorum."
                },
                "answer": "(a)"
            },
            {
                "question_number": 4,
                "question_text": "Which of the following are advantages of blockchain in supply-chain systems?",
                "options": {
                    "a": "Tamper-evident audit trail",
                    "b": "Automatic deletion of transaction history",
                    "c": "Improved transparency among participants",
                    "d": "Removal of all governance requirements"
                },
                "answer": "(a) and (c)"
            },
            {
                "question_number": 5,
                "question_text": "What mechanism ensures progress in PBFT when the primary replica becomes faulty?",
                "options": {
                    "a": "Increasing block size",
                    "b": "Timeout-based view change protocol",
                    "c": "Switching to PoW",
                    "d": "Re-broadcasting old transactions"
                },
                "answer": "(b)"
            },
            {
                "question_number": 6,
                "question_text": "Which of the following statements correctly describe permissioned blockchain systems?",
                "options": {
                    "a": "Participants are authenticated before joining",
                    "b": "All nodes remain anonymous",
                    "c": "Access to transaction data may be restricted",
                    "d": "Consensus mechanisms are unnecessary"
                },
                "answer": "(a) and (c)"
            },
            {
                "question_number": 7,
                "question_text": "In Hyperledger Fabric, what is the purpose of channels?",
                "options": {
                    "a": "To increase mining difficulty",
                    "b": "To create logically separate ledgers among subsets of participants",
                    "c": "To replace consensus mechanisms",
                    "d": "To store private cryptographic keys"
                },
                "answer": "(b)"
            },
            {
                "question_number": 8,
                "question_text": "In a Byzantine Fault Tolerant (BFT) system with f malicious nodes, why is the total number of replicas $n\\ge3f+1$ required?",
                "options": {
                    "a": "To ensure that any two quorums of size $2f+1$ share at least one honest replica.",
                    "b": "To eliminate digital signatures and hashing.",
                    "c": "To ensure the system can function with $2f+1$ faulty nodes.",
                    "d": "To minimize the number of communication rounds to $O(1)$"
                },
                "answer": "(a)"
            },
            {
                "question_number": 9,
                "question_text": "Which of the following properties characterize committee-based consensus protocols such as Algorand?",
                "options": {
                    "a": "Committee membership is rotated and unique for every round",
                    "b": "Selection is based on cryptographic randomness (VRF)",
                    "c": "Membership is publicly predictable long in advance",
                    "d": "The entire network validates every block to ensure maximum security."
                },
                "answer": "(a) and (b)"
            },
            {
                "question_number": 10,
                "question_text": "Which of the following are key architectural features of Hyperledger Fabric?",
                "options": {
                    "a": "Modular design with pluggable components",
                    "b": "Mandatory native cryptocurrency",
                    "c": "Separation of transaction endorsement and ordering",
                    "d": "Public anonymous participation"
                },
                "answer": "(a) and (c)"
            }
        ]
    },
    {
        "assignment": "Assignment 8",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following statements is/are FALSE regarding the PBFT and PoW consensus mechanisms?",
                "options": {
                    "a": "PBFT is generally used in permissioned blockchain environments with known validators.",
                    "b": "PoW is suited for open public networks where participants may be anonymous.",
                    "c": "PBFT is effective for large, highly decentralized public networks with thousands of nodes.",
                    "d": "PoW requires significant computational effort to validate new blocks"
                },
                "answer": "(c)"
            },
            {
                "question_number": 2,
                "question_text": "Which mechanism ensures deterministic finality in PBFT-based systems?",
                "options": {
                    "a": "Longest-chain selection",
                    "b": "Computational difficulty",
                    "c": "Quorum-based agreement with overlapping honest replicas",
                    "d": "Randomized leader selection"
                },
                "answer": "(c)"
            },
            {
                "question_number": 3,
                "question_text": "In Bitcoin-NG, what is the primary effect of separating leader election from transaction serialization?",
                "options": {
                    "a": "Eliminates Proof-of-Work",
                    "b": "Allows higher transaction throughput",
                    "c": "Makes block intervals deterministic",
                    "d": "Removes fork possibility"
                },
                "answer": "(b)"
            },
            {
                "question_number": 4,
                "question_text": "Which of the following statements is TRUE regarding block propagation in Bitcoin-NG?",
                "options": {
                    "a": "Micro-blocks are used to carry transactions and are produced frequently between key-blocks.",
                    "b": "Key-blocks are produced frequently, while micro-blocks are infrequent.",
                    "c": "Both key-blocks and micro-blocks are produced at the same rate.",
                    "d": "Micro-blocks determine the leader, while key-blocks only store transactions."
                },
                "answer": "(a)"
            },
            {
                "question_number": 5,
                "question_text": "What scalability limitation of classical PBFT does CoSi attempt to improve?",
                "options": {
                    "a": "Energy consumption",
                    "b": "Quadratic communication overhead",
                    "c": "Block size restrictions",
                    "d": "Lack of cryptographic signatures"
                },
                "answer": "(b)"
            },
            {
                "question_number": 6,
                "question_text": "Which of the following statements is TRUE regarding block (or commitment) propagation in Byzcoin?",
                "options": {
                    "a": "Byzcoin uses collective signing (CoSi) to allow blocks to be committed quickly once validators reach agreement.",
                    "b": "Byzcoin relies on a single leader to sign each block, similar to classical PoW mining.",
                    "c": "In Byzcoin, blocks are only propagated after several minutes to reduce network traffic.",
                    "d": "Byzcoin avoids using keyblocks entirely and relies only on microblocks for consensus."
                },
                "answer": "(a)"
            },
            {
                "question_number": 7,
                "question_text": "In Byzcoin, what is the main benefit of using collective signing for block commitment?",
                "options": {
                    "a": "Eliminates the need for leader election",
                    "b": "Reduces signature verification overhead",
                    "c": "Guarantees probabilistic finality",
                    "d": "Removes quorum requirements"
                },
                "answer": "(b)"
            },
            {
                "question_number": 8,
                "question_text": "Which trade-off best characterizes BFT-based consensus compared to Proof-of-Work?",
                "options": {
                    "a": "Higher node scalability but lower throughput",
                    "b": "No need for identity management",
                    "c": "Lower communication cost but higher energy consumption",
                    "d": "Deterministic finality but limited scalability to very large networks"
                },
                "answer": "(d)"
            },
            {
                "question_number": 9,
                "question_text": "In Hyperledger Fabric, why is transaction endorsement performed before ordering?",
                "options": {
                    "a": "To determine mining difficulty",
                    "b": "To execute business logic and verify endorsement policy compliance",
                    "c": "To reduce block interval",
                    "d": "To eliminate validation"
                },
                "answer": "(b)"
            },
            {
                "question_number": 10,
                "question_text": "What happens during the validation phase of a Fabric transaction?",
                "options": {
                    "a": "Mining competition selects the block",
                    "b": "The world state is updated without verification",
                    "c": "Endorsement policies and read-write set consistency are verified before updating world state",
                    "d": "Proof-of-Work puzzles are solved"
                },
                "answer": "(c)"
            }
        ]
    },
    {
        "assignment": "Assignment 9",
        "questions": [
            {
                "question_number": 1,
                "question_text": "What specific limitation of Bitcoin-NG does ByzCoin attempt to solve?",
                "options": {
                    "a": "The requirement for all miners to share their private keys with the entire network",
                    "b": "The introduction of faulty or malicious microblocks that are only discovered at the end of a round",
                    "c": "The inability to elect a leader using proof of work",
                    "d": "The lack of support for any form of cryptographic signatures on transactions"
                },
                "answer": "(b)"
            },
            {
                "question_number": 2,
                "question_text": "The 'Blockchain Performance Triangle' illustrates the trade-offs between which three properties?",
                "options": {
                    "a": "Throughput, Latency, and Scalability",
                    "b": "Scalability, Security, and Decentralization",
                    "c": "Consistency, Availability, and Tolerance",
                    "d": "Proof of Work, PBFT, and Collective Signing."
                },
                "answer": "(b)"
            },
            {
                "question_number": 3,
                "question_text": "ByzCoin improves upon traditional Practical Byzantine Fault Tolerance (PBFT) by integrating it with Proof of Work (PoW) and Collective Signing (CoSi). Which of the following statements correctly describe the technical improvements in ByzCoin for a network of n nodes?",
                "options": {
                    "a": "ByzCoin reduces communication complexity from $O(n^{2})$ to $O(n)$ by using a tree-based multicast protocol.",
                    "b": "ByzCoin reduces consensus latency from $O(n^{2})$ to $O(\\log n)$ by using a tree-based communication structure.",
                    "c": "ByzCoin reduces verification complexity for third-party observers from $O(n)$ to $O(1)$ by using Schnorr multi-signatures.",
                    "d": "ByzCoin eliminates the need for a leader node, reducing the communication complexity to $O(1)$."
                },
                "answer": "(b) and (c)"
            },
            {
                "question_number": 4,
                "question_text": "To select a random committee without centralized coordination, Algorand uses Cryptographic Sortition via a Verifiable Random Function (VRF). When a user runs the VRF, it outputs a hash, a proof, and an integer j. If the algorithm returns $j=0$ for a user, what does this mathematically signify?",
                "options": {
                    "a": "The user is selected as the sole block proposer for the current round.",
                    "b": "The user is a part of the committee, but with a voting weight of 0.",
                    "c": "The user is not a part of the consensus committee for that round.",
                    "d": "The VRF failed, and the user must re-run the algorithm using the seed from round $r-1$."
                },
                "answer": "(c)"
            },
            {
                "question_number": 5,
                "question_text": "Under Algorand's synchrony assumptions, what characterizes weak synchrony?",
                "options": {
                    "a": "There is no communication between nodes",
                    "b": "Messages are guaranteed to be received within a known time bound by almost all honest users.",
                    "c": "The network can be controlled by an adversary for a bounded period of time.",
                    "d": "The protocol only works if the majority of the money is held by one central bank."
                },
                "answer": "(c)"
            },
            {
                "question_number": 6,
                "question_text": "Which of the following is NOT true about Single Sign-on?",
                "options": {
                    "a": "A single user can access multiple services.",
                    "b": "A single identity provider typically maintains the identity of an individual",
                    "c": "During authentication, the identity is not exposed to all the services",
                    "d": "Identity holders use the Identity Provider to authenticate other identity holders"
                },
                "answer": "(d)"
            },
            {
                "question_number": 7,
                "question_text": "Decentralized Identifiers (DIDs) are a W3C recommendation to implement self-sovereign identity. Which of the following accurately describes the technical components and structure of DIDs?",
                "options": {
                    "a": "A DID URI typically follows the syntax: did:<method-name>:<method-specific-identifier>.",
                    "b": "The DID document must contain only JSON-encoded data to ensure compatibility with all blockchain-verified registries.",
                    "c": "The DID document includes cryptographic public keys and authentication methods so the verifier can verify that the subject controls the DID.",
                    "d": "A DID document specifies a \"service endpoint,\" which tells the verifier how to communicate with the DID subject for the next level of service."
                },
                "answer": "(a), (c), and (d)"
            },
            {
                "question_number": 8,
                "question_text": "In the Verifiable Credentials (VC) data model, which entity is responsible for asserting claims about a subject and cryptographically signing them?",
                "options": {
                    "a": "The Holder",
                    "b": "The Verifier",
                    "c": "The Issuer",
                    "d": "The Blockchain miner."
                },
                "answer": "(c)"
            },
            {
                "question_number": 9,
                "question_text": "If Algorand's $BA^{*}$ protocol fails to reach a final consensus in a single round, how does it resolve the situation mathematically and architecturally?",
                "options": {
                    "a": "It runs the $BA^{*}$ protocol repeatedly, then a timeout occurs, and the protocol moves to the next round with a newly selected random committee.",
                    "b": "Mathematically, exactly 10 executions of $BA^{*}$ are required to force a final consensus under weak synchrony.",
                    "c": "Algorand mathematically demonstrates that running $BA^{*}$ 2 to 3 times is typically sufficient to reach final consensus, even if up to 49% of participants are malicious.",
                    "d": "It permanently halts the blockchain to prevent a fork, requiring off-chain governance to reset the verifiable random functions."
                },
                "answer": "(a) and (c)"
            },
            {
                "question_number": 10,
                "question_text": "In the structure of a Decentralized Identifier (DID) URI such as 'did:example:123', what does 'example' represent?",
                "options": {
                    "a": "The DID method",
                    "b": "The DID subject identifier",
                    "c": "The DID document",
                    "d": "The DID scheme"
                },
                "answer": "(a)"
            }
        ]
    },
    {
        "assignment": "Assignment 10",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following denote properties of Hashed Timelock Contracts (HTLC)?",
                "options": {
                    "a": "If the secret is not revealed, the funds are permanently locked and cannot be recovered.",
                    "b": "If the secret is not revealed, all contracts using that secret are automatically executed.",
                    "c": "HTLCs restrict the spending of funds until a valid secret (preimage) is revealed or a predefined timeout occurs.",
                    "d": "If the secret is not revealed, the funds are automatically transferred to the recipient after the timeout."
                },
                "answer": "(c)"
            },
            {
                "question_number": 2,
                "question_text": "If a participant in an atomic cross-chain swap halts during the \"triggering phase\" (after the hashlock secret has been revealed), what is the resulting state for a conforming counterparty?",
                "options": {
                    "a": "The counterparty is \"worse off\" because they have lost their asset.",
                    "b": "The protocol guarantees that the conforming party either receives their intended asset or retains their original asset.",
                    "c": "All assets on all involved blockchains are permanently frozen.",
                    "d": "The counterparty must wait for a consensus-level view change to reclaim their funds."
                },
                "answer": "(b)"
            },
            {
                "question_number": 3,
                "question_text": "Which of the following are inherent risks or disadvantages associated with using a Centralized Trusted Third Party (TTP) for cross-chain asset transfers?",
                "options": {
                    "a": "Users must relinquish control of their funds to the third party.",
                    "b": "The third party represents a single point of failure.",
                    "c": "Cross-chain transfers cannot be performed using a third party.",
                    "d": "Users may lose funds if the third party is compromised or shuts down."
                },
                "answer": "(a), (b), and (d)"
            },
            {
                "question_number": 4,
                "question_text": "Why is \"Consensus-driven\" data transfer emphasized for permissioned blockchains?",
                "options": {
                    "a": "To ensure that only the administrator of the network can authorize a transfer.",
                    "b": "To guarantee that the data being moved is not a temporary or unconfirmed state of the source ledger.",
                    "c": "Because permissioned blockchains do not support hashlocks.",
                    "d": "To allow the destination network to participate in the mining process of the source network."
                },
                "answer": "(b)"
            },
            {
                "question_number": 5,
                "question_text": "In the three-party atomic swap scenario (Alice, Bob, Carol) involving an alt-coin, Bitcoin, and a car title, why is the sequence of timelocks (64, 54, 44) critical?",
                "options": {
                    "a": "To ensure the car title is transferred before Alice spends her alt-coins.",
                    "b": "To prevent the Bitcoin network from crashing due to high transaction volume.",
                    "c": "To allow Carol to claim her Bitcoin and Bob to claim his alt-coins before their respective contracts expire, even if the secret s is revealed late in the chain.",
                    "d": "To ensure that Alice, as the generator of the secret, has the least amount of time to act."
                },
                "answer": "(c)"
            },
            {
                "question_number": 6,
                "question_text": "According to the permissioned blockchain interoperability (e.g., between TradeLens and We.Trade), what must be included with the data moving from the source network to the destination?",
                "options": {
                    "a": "A set of endorsements or signatures representing the consensus view of the source network.",
                    "b": "A proof that the data has been encrypted using the destination network's private key.",
                    "c": "Verification that the data sharing complies with the source network's \"Exposure Control\" policy.",
                    "d": "A physical bill of lading scanned into a PDF format."
                },
                "answer": "(a) and (c)"
            },
            {
                "question_number": 7,
                "question_text": "During the Hyperledger Indy identity configuration, which statements correctly describe the roles of Stewards and Trust Anchors?",
                "options": {
                    "a": "Stewards have the permission to register new DIDs (verinyms) on the ledger.",
                    "b": "Trust Anchors are responsible for maintaining the RBFT consensus nodes.",
                    "c": "Trust Anchors, such as a University, have the authority to issue verifiable credentials to users.",
                    "d": "Stewards are pre-approved participants who can approve the transition of a user to a Trust Anchor role."
                },
                "answer": "(a), (c), and (d)"
            },
            {
                "question_number": 8,
                "question_text": "In the permissioned interoperability relay architecture, what does the \"Data Acceptance Policy\" in the destination network (Network A) evaluate?",
                "options": {
                    "a": "The current exchange rate of the assets being transferred.",
                    "b": "Whether the received data has a sufficient number of valid attestations/signatures from the source network.",
                    "c": "The identity of the individual programmer who wrote the source chaincode.",
                    "d": "If the source network (Network B) has a higher market cap than Network A."
                },
                "answer": "(b)"
            },
            {
                "question_number": 9,
                "question_text": "Why does Hyperledger Indy use a \"Genesis Transaction\" file (pool_transactions_genesis) during the application setup?",
                "options": {
                    "a": "It contains the history of every identity ever created since the start of the web.",
                    "b": "It is a legal document that Alice must sign before using the system.",
                    "c": "It reboots the nodes every time a new transaction is made.",
                    "d": "It provides the initial IP addresses, ports, and keys of the nodes in the Indy pool so the SDK can connect to the network."
                },
                "answer": "(d)"
            },
            {
                "question_number": 10,
                "question_text": "In the Indy tutorial, the University sets support_revocation: False when creating a Credential Definition. What is the implication of this setting?",
                "options": {
                    "a": "The University can never issue more than one credential.",
                    "b": "Once issued, the University cannot use an Indy Revocation List to invalidate that specific transcript in the future.",
                    "c": "Alice is forbidden from showing her transcript to any company.",
                    "d": "The credential will automatically delete itself from Alice's wallet after 24 hours."
                },
                "answer": "(b)"
            }
        ]
    },
    {
        "assignment": "Assignment 11",
        "questions": [
            {
                "question_number": 1,
                "question_text": "What specific gap does Hyperledger Aries fill when used alongside Hyperledger Indy?",
                "options": {
                    "a": "It provides the consensus algorithm necessary for Indy to mine blocks.",
                    "b": "It introduces a new native cryptocurrency to incentivize Indy node operators.",
                    "c": "It gives the infrastructure for blockchain-routed peer-to-peer interactions and the secure transport of digital credentials between participants.",
                    "d": "It replaces Indy's distributed ledger entirely by acting as a faster, centralized database."
                },
                "answer": "(c)"
            },
            {
                "question_number": 2,
                "question_text": "According to the architecture of the Aries Cloud Agent Python (ACA-Py) discussed in the lecture, which of the following are primary modules/components?",
                "options": {
                    "a": "Core Capabilities",
                    "b": "REST API Module",
                    "c": "Proof of Work Consensus Engine",
                    "d": "Aries Protocols (DIDcomm)"
                },
                "answer": "(a), (b) and (d)"
            },
            {
                "question_number": 3,
                "question_text": "In the context of selfish mining, suppose an attacker's mining pool privately mines two consecutive blocks while the honest network mines one competing block. The attacker then releases its private chain, and both attacker blocks are successfully accepted into the main chain (i.e., no fork race or block loss occurs). If the block reward is 6.25 bitcoins per block, how much total reward does the attacker's pool earn?",
                "options": {
                    "a": "6.25 bitcoins",
                    "b": "12.5 bitcoins",
                    "c": "18.75 bitcoins",
                    "d": "8.25 bitcoins"
                },
                "answer": "(b)"
            },
            {
                "question_number": 4,
                "question_text": "In the context of transaction privacy leakage, what mechanism is mentioned in the lecture as a way to use decoys to obscure the trace of cryptocurrency transactions?",
                "options": {
                    "a": "Genesis Blocks",
                    "b": "Chaff coins (Mixins)",
                    "c": "51% Padding",
                    "d": "Webhooks"
                },
                "answer": "(b)"
            },
            {
                "question_number": 5,
                "question_text": "In an eclipse attack scenario discussed in lecture 54, suppose an attacker controls 40% of the network's hashing power, while a victim node has 30% and the rest of the network holds the remaining 30%. If the attacker successfully isolates (eclipses) the victim from the rest of the network, which of the following statements correctly describe what happens?",
                "options": {
                    "a": "The attacker now effectively controls 70% of the hashing power on the main chain.",
                    "b": "The honest nodes (victim + rest of the network) can no longer combine their 60% hashing power.",
                    "c": "The attacker directly competes with the victim with a 40% vs 30% advantage.",
                    "d": "The attacker directly competes with the rest of the network with a 40% vs 30% advantage."
                },
                "answer": "(b), (c), and (d)"
            },
            {
                "question_number": 6,
                "question_text": "In the Fomo3D smart contract game, every time someone buys a ticket, the countdown timer is extended by 30 seconds. Suppose an attacker buys a ticket when there are exactly 3 minutes left on the clock, and then launches a suppression attack by flooding the network with high gas-price transactions so that no one else's transactions get included in blocks. Assuming no honest transactions go through during this time, how many ticket purchases did the attacker effectively prevent?",
                "options": {
                    "a": "3 purchases",
                    "b": "6 purchases",
                    "c": "10 purchases",
                    "d": "30 purchases"
                },
                "answer": "(b)"
            },
            {
                "question_number": 7,
                "question_text": "What is the primary objective of an \"Eclipse Attack\" on a blockchain network?",
                "options": {
                    "a": "To gain majority control (51%) of the network's hashing power by combining mining pools",
                    "b": "To isolate a target node from the rest of the network by filling its peer connections with attacker-controlled nodes",
                    "c": "To take advantage of smart contract bugs to steal funds",
                    "d": "To crack a user's private key using brute force"
                },
                "answer": "(b)"
            },
            {
                "question_number": 8,
                "question_text": "In an eclipse attack, an attacker can overwhelm a node by filling its \"new\" and \"tried\" peer tables with malicious IP addresses, effectively isolating it from honest peers. Based on the lecture, which of the following is a practical way developers can reduce this risk?",
                "options": {
                    "a": "Force all nodes to rely on a centralized and trusted DNS server for peer discovery.",
                    "b": "Change how IP address buckets are managed so that malicious entries are gradually replaced by honest ones.",
                    "c": "Require nodes to pass a strict Proof of Stake check before joining the network.",
                    "d": "Encrypt the node's local database to hide the peer tables from attackers."
                },
                "answer": "(b)"
            },
            {
                "question_number": 9,
                "question_text": "In a double-spending attack where the attacker is working together with a mining pool, how is the vendor actually cheated?",
                "options": {
                    "a": "The attacker sends a payment to the vendor and receives the service, but the colluding mining pool later confirms a conflicting transaction that sends the same coins back to the attacker.",
                    "b": "The attacker steals the vendor's digital signature and uses it to drain their wallet.",
                    "c": "The attacker creates a private chain of blocks that removes the vendor's node from the network.",
                    "d": "The attacker uses fake \"chaff coins\" to make the payment appear larger than it really is."
                },
                "answer": "(a)"
            },
            {
                "question_number": 10,
                "question_text": "In an Eclipse Attack, how does the attacker actually isolate a victim node from the rest of the network?",
                "options": {
                    "a": "By interfering with the ISP's routing hardware",
                    "b": "By launching a DDoS attack on the victim's internet provider",
                    "c": "By hacking the victim's wallet so it ignores blocks",
                    "d": "By filling the victim's peer tables with attacker-controlled IPs"
                },
                "answer": "(d)"
            }
        ]
    },
    {
        "assignment": "Assignment 12",
        "questions": [
            {
                "question_number": 1,
                "question_text": "Which of the following is a suitable use case for a blockchain-based solution in real-world systems?",
                "options": {
                    "a": "Storing high-frequency sensor data that requires rapid deletion and modification",
                    "b": "Creating a transparent and tamper-evident supply-chain tracking system for goods",
                    "c": "Running a machine learning model training directly on a public blockchain",
                    "d": "Hosting large video files for a global streaming platform"
                },
                "answer": "(b)"
            },
            {
                "question_number": 2,
                "question_text": "In interbank settlements, what issue does Project Ubin Phase 2 try to solve using decentralized multilateral netting?",
                "options": {
                    "a": "Preventing double-spending of digital currencies",
                    "b": "Verifying identities between banks",
                    "c": "Resolving gridlock situations where banks lack liquidity for individual payments but are overall solvent",
                    "d": "Stopping unauthorized access to central bank accounts"
                },
                "answer": "(c)"
            },
            {
                "question_number": 3,
                "question_text": "The Stellar Consensus Protocol (SCP) uses federated voting. Which of the following are the key steps involved?",
                "options": {
                    "a": "Propose",
                    "b": "Vote",
                    "c": "Accept",
                    "d": "Prepare",
                    "e": "Confirm"
                },
                "answer": "(b), (c), and (e)"
            },
            {
                "question_number": 4,
                "question_text": "According to research by Amores-Sesar et al., what level of overlap in trusted nodes (UNL overlap) is now recommended for safety in the Ripple network?",
                "options": {
                    "a": "20%",
                    "b": "40%",
                    "c": "80%",
                    "d": "Over 90%"
                },
                "answer": "(d)"
            },
            {
                "question_number": 5,
                "question_text": "In the CollabFed decentralized marketplace model, how is a request from a public blockchain verified and transferred to a private consortium ledger?",
                "options": {
                    "a": "Through a central broker API",
                    "b": "Using SPV (Simplified Payment Verification) plus approval from two-thirds of service providers",
                    "c": "By running Proof of Work on the private ledger",
                    "d": "By encrypting it with a shared private key"
                },
                "answer": "(b)"
            },
            {
                "question_number": 6,
                "question_text": "Why is it better to use a blockchain-based access log for sensitive government data instead of duplicating the data itself?",
                "options": {
                    "a": "It speeds up access to large files",
                    "b": "It allows deletion of stored data",
                    "c": "It minimizes breach risks while keeping a transparent record of access",
                    "d": "It removes the need for centralized storage"
                },
                "answer": "(c)"
            },
            {
                "question_number": 7,
                "question_text": "How does CollabFed combine multiple service provider signatures into a single response for users?",
                "options": {
                    "a": "Schnorr multi-signatures",
                    "b": "CoSi (Collective Signing) using BLS signatures",
                    "c": "Ring signatures",
                    "d": "HMAC"
                },
                "answer": "(b)"
            },
            {
                "question_number": 8,
                "question_text": "What was the main goal of Project Ubin Phase 3 (Delivery versus Payment)?",
                "options": {
                    "a": "Automating GST collection",
                    "b": "Enabling atomic exchange of cash and securities across different systems",
                    "c": "Supporting cross-border payments",
                    "d": "Building a retail payment interface"
                },
                "answer": "(b)"
            },
            {
                "question_number": 9,
                "question_text": "What performance characteristics were observed for the Stellar network?",
                "options": {
                    "a": "Transaction throughput of approximately 350 TPS",
                    "b": "Transaction finality/latency of approximately 1 second",
                    "c": "Energy consumption comparable to Bitcoin mining",
                    "d": "Confirmation times ranging between 3 to 5 minutes"
                },
                "answer": "(a) and (b)"
            },
            {
                "question_number": 10,
                "question_text": "In decentralized marketplaces without platforms like Booking.com, what major challenge still remains?",
                "options": {
                    "a": "Difficulty ordering transactions",
                    "b": "Lack of quick authority for real-time dispute resolution",
                    "c": "Poor blockchain interoperability",
                    "d": "High smart contract costs"
                },
                "answer": "(b)"
            }
        ]
    }
];
