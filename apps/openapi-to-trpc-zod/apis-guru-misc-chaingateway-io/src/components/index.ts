import * as z from 'zod'

export const AddressSchema = z
  .object({ ethereumaddress: z.string() })
  .meta({ examples: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }] })

export type AddressSchema = z.infer<typeof AddressSchema>

export const CipherparamsSchema = z
  .object({ iv: z.string() })
  .meta({ examples: [{ iv: '76e6f2497b9f2a8e024fc752a5418a6d' }] })

export type CipherparamsSchema = z.infer<typeof CipherparamsSchema>

export const KdfparamsSchema = z
  .object({ dklen: z.int32(), n: z.int32(), p: z.int32(), r: z.int32(), salt: z.string() })
  .meta({
    examples: [
      {
        dklen: 32,
        n: 131072,
        p: 1,
        r: 8,
        salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
      },
    ],
  })

export type KdfparamsSchema = z.infer<typeof KdfparamsSchema>

export const CryptoSchema = z
  .object({
    cipher: z.string(),
    cipherparams: CipherparamsSchema,
    ciphertext: z.string(),
    kdf: z.string(),
    kdfparams: KdfparamsSchema,
    mac: z.string(),
  })
  .meta({
    examples: [
      {
        cipher: 'aes-128-ctr',
        cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
        ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
        kdf: 'scrypt',
        kdfparams: {
          dklen: 32,
          n: 131072,
          p: 1,
          r: 8,
          salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
        },
        mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
      },
    ],
  })

export type CryptoSchema = z.infer<typeof CryptoSchema>

export const ContentSchema = z
  .object({ address: z.string(), crypto: CryptoSchema, id: z.string(), version: z.int32() })
  .meta({
    examples: [
      {
        address: '71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        crypto: {
          cipher: 'aes-128-ctr',
          cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
          ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
          kdf: 'scrypt',
          kdfparams: {
            dklen: 32,
            n: 131072,
            p: 1,
            r: 8,
            salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
          },
          mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
        },
        id: '85b790ff-408e-42b8-b123-bec9523964dc',
        version: 3,
      },
    ],
  })

export type ContentSchema = z.infer<typeof ContentSchema>

export const FailedIpnSchema = z
  .object({
    action: z.string(),
    amount: z.string(),
    contractaddress: z.string(),
    ethereumaddress: z.string(),
    id: z.string(),
    timestamp: z.string(),
    url: z.string(),
  })
  .meta({
    examples: [
      {
        action: 'deposit',
        amount: '496588.7771277759',
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        id: '17766',
        timestamp: '2020-09-19 14:33:01',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  })

export type FailedIpnSchema = z.infer<typeof FailedIpnSchema>

export const IpnSchema = z
  .object({ contractaddress: z.string(), ethereumaddress: z.string(), url: z.string() })
  .meta({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  })

export type IpnSchema = z.infer<typeof IpnSchema>

export const TransactionSchema = z
  .object({
    amount: z.string(),
    block_number: z.string(),
    contract_address: z.string(),
    from: z.string(),
    gas: z.string(),
    gas_price: z.string(),
    to: z.string(),
    token_decimals: z.string(),
    token_name: z.string(),
    token_supply: z.string(),
    token_symbol: z.string(),
    txid: z.string(),
    type: z.string(),
  })
  .meta({
    examples: [
      {
        amount: '10',
        block_number: '6432816',
        contract_address: '0x9E2B71e87d9304c4773674584EB9D0c838643568',
        from: '0x8dF9654c7D81c850FDd35D93292B2fC60e666bF0',
        gas: '90000',
        gas_price: '9',
        to: '0xbee9422f1b65687d0cb923bbd1fc5ccb9307e861',
        token_decimals: '18',
        token_name: 'Shopiblock',
        token_supply: '1000000000',
        token_symbol: 'SHB',
        txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b',
        type: 'ERC20',
      },
    ],
  })

export type TransactionSchema = z.infer<typeof TransactionSchema>

export const ClearAddressSchema = z
  .object({
    amount: z.number(),
    ethereumaddress: z.string(),
    gas: z.number(),
    newaddress: z.string(),
    ok: z.boolean(),
    total: z.string(),
    txid: z.string(),
  })
  .meta({
    examples: [
      {
        amount: 0.02300916225,
        ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        gas: 0.0025199999999999997,
        newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        ok: true,
        total: '0.025529162250000000',
        txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
      },
    ],
  })

export type ClearAddressSchema = z.infer<typeof ClearAddressSchema>

export const ClearAddressRequestSchema = z
  .object({ ethereumaddress: z.string(), newaddress: z.string(), password: z.string() })
  .meta({
    examples: [
      {
        ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        password: 'padN39QkRA2hJ',
      },
    ],
  })

export type ClearAddressRequestSchema = z.infer<typeof ClearAddressRequestSchema>

export const DeleteAddressSchema = z
  .object({ deleted: z.boolean(), ethereumaddress: z.string(), ok: z.boolean() })
  .meta({
    examples: [
      { deleted: true, ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', ok: true },
    ],
  })

export type DeleteAddressSchema = z.infer<typeof DeleteAddressSchema>

export const DeleteAddressRequestSchema = z
  .object({ ethereumaddress: z.string(), password: z.string() })
  .meta({
    examples: [
      { ethereumaddress: '0x71892689ed0d79d88ab6ea3783b571b8ece9bee3', password: 'padN39QkRA2hJ' },
    ],
  })

export type DeleteAddressRequestSchema = z.infer<typeof DeleteAddressRequestSchema>

export const ExportAddressSchema = z
  .object({ content: z.string(), filename: z.string(), ok: z.boolean() })
  .meta({
    examples: [
      {
        content:
          "{'version':3,'id':'85b790ff-408e-42b8-b123-bec9523964dc','address':'71892889ed4d79d88ab6ea3783b571b8ece9bef4','crypto':{'ciphertext':'9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f','cipherparams':{'iv':'76e6f2497b9f2a8e024fc752a5418a6d'},'cipher':'aes-128-ctr','kdf':'scrypt','kdfparams':{'dklen':32,'salt':'d11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4','n':131072,'r':8,'p':1},'mac':'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9'}}",
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
      },
    ],
  })

export type ExportAddressSchema = z.infer<typeof ExportAddressSchema>

export const ExportAddressRequestSchema = z
  .object({ ethaddress: z.string(), password: z.string() })
  .meta({
    examples: [
      { ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', password: 'padN39QkRA2hJ' },
    ],
  })

export type ExportAddressRequestSchema = z.infer<typeof ExportAddressRequestSchema>

export const GetBlockSchema = z
  .object({
    block_number: z.string(),
    difficulty: z.string(),
    gas_limit: z.string(),
    gas_used: z.string(),
    hash: z.string(),
    miner: z.string(),
    ok: z.boolean(),
    parent_hash: z.string(),
    size_in_bytes: z.string(),
    time_stamp: z.string(),
    transactions_count: z.string(),
  })
  .meta({
    examples: [
      {
        block_number: '5000000',
        difficulty: '2546613975853490',
        gas_limit: '8000029',
        gas_used: '7994053',
        hash: '0x7d5a4369273c723454ac137f48a4f142b097aa2779464e6505f1b1c5e37b5382',
        miner: '0xb2930B35844a230f00E51431aCAe96Fe543a0347',
        ok: true,
        parent_hash: '0xcae4df80f5862e4321690857eded0d8a40136dafb8155453920bade5bd0c46c0',
        size_in_bytes: '24017',
        time_stamp: '2018-01-30 14:41:33',
        transactions_count: '109',
      },
    ],
  })

export type GetBlockSchema = z.infer<typeof GetBlockSchema>

export const GetBlockRequestSchema = z
  .object({ block: z.string() })
  .meta({ examples: [{ block: '5000000' }] })

export type GetBlockRequestSchema = z.infer<typeof GetBlockRequestSchema>

export const GetEthereumBalanceSchema = z
  .object({ balance: z.number(), ethereumaddress: z.string(), ok: z.boolean() })
  .meta({
    examples: [
      {
        balance: 0.009956019840987648,
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
        ok: true,
      },
    ],
  })

export type GetEthereumBalanceSchema = z.infer<typeof GetEthereumBalanceSchema>

export const GetEthereumBalanceRequestSchema = z
  .object({ ethereumaddress: z.string() })
  .meta({ examples: [{ ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce' }] })

export type GetEthereumBalanceRequestSchema = z.infer<typeof GetEthereumBalanceRequestSchema>

export const GetExchangeRateSchema = z
  .object({ currency: z.string(), ok: z.boolean(), rate: z.number() })
  .meta({ examples: [{ currency: 'eur', ok: true, rate: 321.2 }] })

export type GetExchangeRateSchema = z.infer<typeof GetExchangeRateSchema>

export const GetExchangeRateRequestSchema = z
  .object({ currency: z.string() })
  .meta({ examples: [{ currency: 'eur' }] })

export type GetExchangeRateRequestSchema = z.infer<typeof GetExchangeRateRequestSchema>

export const GetGasPriceSchema = z
  .object({ gasprice: z.int32(), ok: z.boolean() })
  .meta({ examples: [{ gasprice: 70, ok: true }] })

export type GetGasPriceSchema = z.infer<typeof GetGasPriceSchema>

export const GetLastBlockNumberSchema = z
  .object({ blocknumber: z.int32(), ok: z.boolean() })
  .meta({ examples: [{ blocknumber: 10892021, ok: true }] })

export type GetLastBlockNumberSchema = z.infer<typeof GetLastBlockNumberSchema>

export const GetTokenSchema = z
  .object({
    contractaddress: z.string(),
    decimals: z.int32(),
    name: z.string(),
    ok: z.boolean(),
    supply: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    symbol: z.string(),
  })
  .meta({
    examples: [
      {
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        decimals: 2,
        name: 'Bitfranken',
        ok: true,
        supply: 76507131570,
        symbol: 'BIFRA',
      },
    ],
  })

export type GetTokenSchema = z.infer<typeof GetTokenSchema>

export const GetTokenBalanceSchema = z
  .object({
    balance: z.int32(),
    contractaddress: z.string(),
    ethereumaddress: z.string(),
    ok: z.boolean(),
  })
  .meta({
    examples: [
      {
        balance: 9980,
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
        ok: true,
      },
    ],
  })

export type GetTokenBalanceSchema = z.infer<typeof GetTokenBalanceSchema>

export const GetTokenBalanceRequestSchema = z
  .object({ contractaddress: z.string(), ethereumaddress: z.string() })
  .meta({
    examples: [
      {
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
      },
    ],
  })

export type GetTokenBalanceRequestSchema = z.infer<typeof GetTokenBalanceRequestSchema>

export const GetTokenRequestSchema = z
  .object({ contractaddress: z.string() })
  .meta({ examples: [{ contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915' }] })

export type GetTokenRequestSchema = z.infer<typeof GetTokenRequestSchema>

export const GetTransactionsSchema = z
  .object({ ok: z.boolean(), transactions: z.array(TransactionSchema) })
  .meta({
    examples: [
      {
        ok: true,
        transactions: [
          {
            amount: '10',
            block_number: '6432816',
            contract_address: '0x9E2B71e87d9304c4773674584EB9D0c838643568',
            from: '0x8dF9654c7D81c850FDd35D93292B2fC60e666bF0',
            gas: '90000',
            gas_price: '9',
            to: '0xbee9422f1b65687d0cb923bbd1fc5ccb9307e861',
            token_decimals: '18',
            token_name: 'Shopiblock',
            token_supply: '1000000000',
            token_symbol: 'SHB',
            txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b',
            type: 'ERC20',
          },
        ],
      },
    ],
  })

export type GetTransactionsSchema = z.infer<typeof GetTransactionsSchema>

export const GetTransactionsRequestSchema = z
  .object({ txid: z.string() })
  .meta({
    examples: [{ txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b' }],
  })

export type GetTransactionsRequestSchema = z.infer<typeof GetTransactionsRequestSchema>

export const ImportAddressSchema = z
  .object({ ethaddress: z.string(), filename: z.string(), ok: z.boolean() })
  .meta({
    examples: [
      {
        ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
      },
    ],
  })

export type ImportAddressSchema = z.infer<typeof ImportAddressSchema>

export const ImportAddressRequestSchema = z
  .object({ content: ContentSchema, filename: z.string(), password: z.string() })
  .meta({
    examples: [
      {
        content: {
          address: '71892889ed4d79d88ab6ea3783b571b8ece9bef4',
          crypto: {
            cipher: 'aes-128-ctr',
            cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
            ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
            kdf: 'scrypt',
            kdfparams: {
              dklen: 32,
              n: 131072,
              p: 1,
              r: 8,
              salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
            },
            mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
          },
          id: '85b790ff-408e-42b8-b123-bec9523964dc',
          version: 3,
        },
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        password: 'padN39QkRA2hJ',
      },
    ],
  })

export type ImportAddressRequestSchema = z.infer<typeof ImportAddressRequestSchema>

export const ListAddressesSchema = z
  .object({ addresses: z.array(AddressSchema), ok: z.boolean() })
  .meta({
    examples: [
      { addresses: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }], ok: true },
    ],
  })

export type ListAddressesSchema = z.infer<typeof ListAddressesSchema>

export const ListFailedIPNsSchema = z
  .object({ failed_ipns: z.array(FailedIpnSchema), ok: z.boolean() })
  .meta({
    examples: [
      {
        failed_ipns: [
          {
            action: 'deposit',
            amount: '496588.7771277759',
            contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
            ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
            id: '17766',
            timestamp: '2020-09-19 14:33:01',
            url: 'https://yoururl.com/ipnreceiver.php',
          },
        ],
        ok: true,
      },
    ],
  })

export type ListFailedIPNsSchema = z.infer<typeof ListFailedIPNsSchema>

export const ListSubscribedAddressesSchema = z
  .object({ ipns: z.array(IpnSchema), ok: z.boolean() })
  .meta({
    examples: [
      {
        ipns: [
          {
            contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
            ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
            url: 'https://yoururl.com/ipnreceiver.php',
          },
        ],
        ok: true,
      },
    ],
  })

export type ListSubscribedAddressesSchema = z.infer<typeof ListSubscribedAddressesSchema>

export const NewAddressSchema = z
  .object({ ethereumaddress: z.string(), ok: z.boolean(), password: z.string() })
  .meta({
    examples: [
      {
        ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
        password: 'padN39QkRA2hJ',
      },
    ],
  })

export type NewAddressSchema = z.infer<typeof NewAddressSchema>

export const NewAddressRequestSchema = z
  .object({ password: z.string() })
  .meta({ examples: [{ password: 'padN39QkRA2hJ' }] })

export type NewAddressRequestSchema = z.infer<typeof NewAddressRequestSchema>

export const ResendFailedIPNSchema = z
  .object({ id: z.int32(), ok: z.boolean() })
  .meta({ examples: [{ id: 17766, ok: true }] })

export type ResendFailedIPNSchema = z.infer<typeof ResendFailedIPNSchema>

export const ResendFailedIPNRequestSchema = z
  .object({ id: z.int32() })
  .meta({ examples: [{ id: 17766 }] })

export type ResendFailedIPNRequestSchema = z.infer<typeof ResendFailedIPNRequestSchema>

export const SendEthereumSchema = z
  .object({
    amount: z.string(),
    from: z.string(),
    ok: z.boolean(),
    to: z.string(),
    txid: z.string(),
  })
  .meta({
    examples: [
      {
        amount: '0.010000000000000000',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        ok: true,
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
      },
    ],
  })

export type SendEthereumSchema = z.infer<typeof SendEthereumSchema>

export const SendEthereumRequestSchema = z
  .object({ amount: z.number(), from: z.string(), password: z.string(), to: z.string() })
  .meta({
    examples: [
      {
        amount: 0.01,
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        password: 'padN39QkRA2hJ',
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      },
    ],
  })

export type SendEthereumRequestSchema = z.infer<typeof SendEthereumRequestSchema>

export const SendTokenSchema = z
  .object({
    amount: z.int32(),
    contractaddress: z.string(),
    from: z.string(),
    identifier: z.string(),
    ok: z.boolean(),
    to: z.string(),
    txid: z.string(),
  })
  .meta({
    examples: [
      {
        amount: 5,
        contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        identifier: 'CN562',
        ok: true,
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
      },
    ],
  })

export type SendTokenSchema = z.infer<typeof SendTokenSchema>

export const SendTokenRequestSchema = z
  .object({
    amount: z.int32(),
    contractaddress: z.string(),
    from: z.string(),
    identifier: z.string(),
    password: z.string(),
    to: z.string(),
  })
  .meta({
    examples: [
      {
        amount: 5,
        contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        identifier: 'CN562',
        password: 'padN39QkRA2hJ',
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      },
    ],
  })

export type SendTokenRequestSchema = z.infer<typeof SendTokenRequestSchema>

export const SubscribeAddressSchema = z
  .object({
    contractaddress: z.string(),
    ethereumaddress: z.string(),
    ok: z.boolean(),
    url: z.string(),
  })
  .meta({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        ok: true,
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  })

export type SubscribeAddressSchema = z.infer<typeof SubscribeAddressSchema>

export const SubscribeAddressRequestSchema = z
  .object({ contractaddress: z.string(), ethereumaddress: z.string(), url: z.string() })
  .meta({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  })

export type SubscribeAddressRequestSchema = z.infer<typeof SubscribeAddressRequestSchema>

export const UnsubscribeAddressSchema = z
  .object({
    contractaddress: z.string(),
    deleted: z.boolean(),
    ethereumaddress: z.string(),
    ok: z.boolean(),
    url: z.string(),
  })
  .meta({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        deleted: true,
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        ok: true,
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  })

export type UnsubscribeAddressSchema = z.infer<typeof UnsubscribeAddressSchema>

export const UnsubscribeAddressRequestSchema = z
  .object({ contractaddress: z.string(), ethereumaddress: z.string(), url: z.string() })
  .meta({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  })

export type UnsubscribeAddressRequestSchema = z.infer<typeof UnsubscribeAddressRequestSchema>
