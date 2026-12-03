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
    successDescription: 'Accounts Read',
  })
  .output(OBReadAccount6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}',
    tags: ['Accounts'],
    summary: 'Get Accounts',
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
    summary: 'Get Balances',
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
    summary: 'Get Beneficiaries',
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
    summary: 'Get Direct Debits',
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
    summary: 'Get Offers',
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
    summary: 'Get Parties',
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
    summary: 'Get Parties',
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
    summary: 'Get Products',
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
    summary: 'Get Scheduled Payments',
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
    summary: 'Get Standing Orders',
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
    summary: 'Get Statements',
    successDescription: 'Statements Read',
  })
  .input(
    v.object({
      AccountId: v.string(),
      fromStatementDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toStatementDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
    summary: 'Get Statements',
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
    summary: 'Get Statements',
    successDescription: 'Statements Read',
  })
  .input(v.object({ StatementId: v.string(), AccountId: v.string() }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdStatementsStatementIdTransactions = os
  .route({
    method: 'GET',
    path: '/accounts/{AccountId}/statements/{StatementId}/transactions',
    tags: ['Transactions'],
    summary: 'Get Transactions',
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
    summary: 'Get Transactions',
    successDescription: 'Transactions Read',
  })
  .input(
    v.object({
      AccountId: v.string(),
      fromBookingDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toBookingDateTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(OBReadTransaction6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
