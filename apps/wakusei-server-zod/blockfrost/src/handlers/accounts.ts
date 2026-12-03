import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountAddressesAssetsSchema,
  AccountAddressesContentSchema,
  AccountAddressesTotalSchema,
  AccountContentSchema,
  AccountDelegationContentSchema,
  AccountHistoryContentSchema,
  AccountMirContentSchema,
  AccountRegistrationContentSchema,
  AccountRewardContentSchema,
  AccountTransactionsContentSchema,
  AccountUtxoContentSchema,
  AccountWithdrawalContentSchema,
} from '../components'

export const getAccountsStakeAddress = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}',
    tags: ['Cardano » Accounts'],
    summary: 'Specific account address',
    description: 'Obtain information about a specific stake account.\n',
    successDescription: 'Return the account content.',
  })
  .input(z.object({ stake_address: z.string() }))
  .output(AccountContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressRewards = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/rewards',
    tags: ['Cardano » Accounts'],
    summary: 'Account reward history',
    description: 'Obtain information about the reward history of a specific account.\n',
    successDescription: 'Return the account content.',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountRewardContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressHistory = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/history',
    tags: ['Cardano » Accounts'],
    summary: 'Account history',
    description: 'Obtain information about the history of a specific account.\n',
    successDescription: 'Return the account content.',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountHistoryContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressDelegations = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/delegations',
    tags: ['Cardano » Accounts'],
    summary: 'Account delegation history',
    description: 'Obtain information about the delegation of a specific account.',
    successDescription: 'Return the account delegations content',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountDelegationContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressRegistrations = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/registrations',
    tags: ['Cardano » Accounts'],
    summary: 'Account registration history',
    description:
      'Obtain information about the registrations and deregistrations of a specific account.\n',
    successDescription: 'Return the account registration content.',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountRegistrationContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressWithdrawals = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/withdrawals',
    tags: ['Cardano » Accounts'],
    summary: 'Account withdrawal history',
    description: 'Obtain information about the withdrawals of a specific account.\n',
    successDescription: 'Return the account withdrawal content.',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountWithdrawalContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressMirs = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/mirs',
    tags: ['Cardano » Accounts'],
    summary: 'Account MIR history',
    description: 'Obtain information about the MIRs of a specific account.\n',
    successDescription: 'Return the account MIR content.',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountMirContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressAddresses = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/addresses',
    tags: ['Cardano » Accounts'],
    summary: 'Account associated addresses',
    description:
      'Obtain information about the addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
    successDescription: 'Return the account addresses content',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountAddressesContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressAddressesAssets = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/addresses/assets',
    tags: ['Cardano » Accounts'],
    summary: 'Assets associated with the account addresses',
    description:
      'Obtain information about assets associated with addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
    successDescription: 'Return the account addresses content',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountAddressesAssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressAddressesTotal = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/addresses/total',
    tags: ['Cardano » Accounts'],
    summary: 'Detailed information about account associated addresses',
    description:
      'Obtain summed details about all addresses associated with a given account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
    successDescription: 'Return the Address details.',
  })
  .input(z.object({ stake_address: z.string() }))
  .output(AccountAddressesTotalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressUtxos = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/utxos',
    tags: ['Cardano » Accounts'],
    summary: 'Account UTXOs',
    description: 'UTXOs associated with the account.\n',
    successDescription: 'Return the account UTXOs content',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AccountUtxoContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsStakeAddressTransactions = os
  .route({
    method: 'GET',
    path: '/accounts/{stake_address}/transactions',
    tags: ['Cardano » Accounts'],
    summary: 'Account transactions',
    description: 'Transactions associated with the stake address.',
    successDescription: 'Return the list of account transactions',
  })
  .input(
    z.object({
      stake_address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
    }),
  )
  .output(AccountTransactionsContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
