import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ stake_address: v.string() }))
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
  .input(v.object({ stake_address: v.string() }))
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      stake_address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
    }),
  )
  .output(AccountTransactionsContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
