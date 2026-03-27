const counterContractAddress = '0xEF64Ce32ec442fA58b85CE0756aCd3eb16C26CD1'; // add your contract address here
const counterContractAbi = [
    {
        type: 'function',
        name: 'increment',
        inputs: [],
        outputs: [],
        stateMutability: 'nonpayable',
    },
] as const;

export const calls = [
    {
        address: counterContractAddress,
        abi: counterContractAbi,
        functionName: 'increment',
        args: [],
    },
];