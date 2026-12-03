import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FileSchema,
  OBReadAccount6Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadDirectDebit2Schema,
  OBReadOffer1Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadProduct2Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
} from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Get Accounts',
    description:
      "Enables an AISP to retrieve a list of a PSU's accounts and information about those account(s) that the PSU has consented to.",
    successDescription: 'Accounts Read',
  })
  .output(OBReadAccount6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}',
    tags: ['Accounts'],
    summary: 'Get an Account by AccountId',
    description: 'Enables an AISP to retrieve information about a specific PSU account.',
    successDescription: 'Accounts Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadAccount6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdBalances = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/balances',
    tags: ['Balances'],
    summary: 'Get Balances for an AccountId',
    description:
      'Enables an AISP to retrieve account balance information for a specific PSU account.',
    successDescription: 'Balances Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadBalance1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdBeneficiaries = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/beneficiaries',
    tags: ['Beneficiaries'],
    summary: 'Get Beneficiaries for an AccountId',
    description: 'Enables an AISP to retrieve Beneficiary information for a specific PSU account.',
    successDescription: 'Beneficiaries Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadBeneficiary5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdDirectDebits = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/direct-debits',
    tags: ['Direct Debits'],
    summary: 'Get Direct Debits for an AccountId',
    description: 'Enables an AISP to retrieve Direct Debit information for a specific PSU account.',
    successDescription: 'Direct Debits Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadDirectDebit2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdOffers = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/offers',
    tags: ['Offers'],
    summary: 'Get Offers for an AccountId',
    description: 'Enables an AISP to retrieve any offer information for a specific PSU account.',
    successDescription: 'Offers Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadOffer1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdParties = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/parties',
    tags: ['Parties'],
    summary: 'Get Parties for an AccountId',
    description: 'Enables an AISP to retrieve details about the PSU account-holder(s)/operator(s).',
    successDescription: 'Parties Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadParty3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdParty = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/party',
    tags: ['Parties'],
    summary: 'Get Party for an AccountId',
    description:
      'Enables an AISP to retrieve details about the party that gave permission to the AISP to view a specific PSU account.',
    successDescription: 'Parties Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadParty2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdProduct = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/product',
    tags: ['Products'],
    summary: 'Get Product for an AccountId',
    description:
      'Enables an AISP to retrieve the account product information for a specific PSU account.',
    successDescription: 'Products Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadProduct2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdScheduledPayments = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/scheduled-payments',
    tags: ['Scheduled Payments'],
    summary: 'Get Scheduled Payments for an AccountId',
    description:
      'Enables an AISP to retrieve Scheduled Payment information for a specific PSU account.',
    successDescription: 'Scheduled Payments Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadScheduledPayment3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdStandingOrders = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/standing-orders',
    tags: ['Standing Orders'],
    summary: 'Get Standing Orders for an AccountId',
    description:
      'Enables an AISP to retrieve Standing Order information for a specific PSU account.',
    successDescription: 'Standing Orders Read',
  })
  .input(v.object({ AccountId: v.string() }))
  .output(OBReadStandingOrder6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdStatements = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/statements',
    tags: ['Statements'],
    summary: 'Get Statements for an AccountId',
    description: 'Enables an AISP to retrieve statement information for a specific PSU account.',
    successDescription: 'Statements Read',
  })
  .input(
    v.object({
      AccountId: v.string(),
      fromStatementDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-01-01T00:00:00'] }),
        ),
      ),
      toStatementDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-12-31T23:59:59'] }),
        ),
      ),
    }),
  )
  .output(OBReadStatement2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdStatementsStatementId = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/statements/{StatementId}',
    tags: ['Statements'],
    summary: 'Get Statement by StatementId for an AccountId',
    description:
      'Enables an AISP to retrieve the statement information resource for a specific statement.',
    successDescription: 'Statements Read',
  })
  .input(v.object({ StatementId: v.string(), AccountId: v.string() }))
  .output(OBReadStatement2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdStatementsStatementIdFile = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/statements/{StatementId}/file',
    tags: ['Statements'],
    summary: 'Get Statement file by StatementId for an AccountId',
    description: 'Enables an AISP to retrieve a non-json representation of a specific statement.',
    successDescription: 'Statements Read\n\nASPSP will specify all available content types\n',
  })
  .input(v.object({ StatementId: v.string(), AccountId: v.string() }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdStatementsStatementIdTransactions = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/statements/{StatementId}/transactions',
    tags: ['Statements'],
    summary: 'Get Statement Transactions for an AccountId',
    description:
      'Enables an AISP to retrieve transactions that appear on a selected statement for a specific PSU account.',
    successDescription: 'Transactions Read',
  })
  .input(v.object({ StatementId: v.string(), AccountId: v.string() }))
  .output(OBReadTransaction6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdTransactions = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/transactions',
    tags: ['Transactions'],
    summary: 'Get Transactions for an AccountId',
    description: 'Enables an AISP to retrieve transaction information for a specific PSU account.',
    successDescription: 'Transactions Read',
  })
  .input(
    v.object({
      AccountId: v.string(),
      fromBookingDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-01-01T00:00:00'] }),
        ),
      ),
      toBookingDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-12-31T23:59:59'] }),
        ),
      ),
    }),
  )
  .output(OBReadTransaction6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
