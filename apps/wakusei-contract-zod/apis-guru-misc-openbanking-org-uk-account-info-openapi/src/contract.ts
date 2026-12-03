import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  FileSchema,
  OBReadAccount6Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadConsent1Schema,
  OBReadConsentResponse1Schema,
  OBReadDirectDebit2Schema,
  OBReadOffer1Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadProduct2Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
} from './components'

export const contract = {
  postAccountAccessConsents: oc
    .route({
      method: 'POST',
      path: '/account-access-consents',
      tags: ['Account Access'],
      summary: 'Create Account Access Consents',
      successStatus: 201,
      successDescription: 'Account Access Consents Created',
    })
    .input(OBReadConsent1Schema)
    .output(OBReadConsentResponse1Schema),
  getAccountAccessConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/account-access-consents/{ConsentId}',
      tags: ['Account Access'],
      summary: 'Get Account Access Consents',
      successDescription: 'Account Access Consents Read',
    })
    .input(z.object({ ConsentId: z.string() }))
    .output(OBReadConsentResponse1Schema),
  deleteAccountAccessConsentsConsentId: oc
    .route({
      method: 'DELETE',
      path: '/account-access-consents/{ConsentId}',
      tags: ['Account Access'],
      summary: 'Delete Account Access Consents',
      successStatus: 204,
      successDescription: 'Account Access Consents Deleted',
    })
    .input(z.object({ ConsentId: z.string() })),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Get Accounts',
      successDescription: 'Accounts Read',
    })
    .output(OBReadAccount6Schema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}',
      tags: ['Accounts'],
      summary: 'Get Accounts',
      successDescription: 'Accounts Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadAccount6Schema),
  getAccountsAccountIdBalances: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/balances',
      tags: ['Balances'],
      summary: 'Get Balances',
      successDescription: 'Balances Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadBalance1Schema),
  getAccountsAccountIdBeneficiaries: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/beneficiaries',
      tags: ['Beneficiaries'],
      summary: 'Get Beneficiaries',
      successDescription: 'Beneficiaries Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadBeneficiary5Schema),
  getAccountsAccountIdDirectDebits: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/direct-debits',
      tags: ['Direct Debits'],
      summary: 'Get Direct Debits',
      successDescription: 'Direct Debits Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadDirectDebit2Schema),
  getAccountsAccountIdOffers: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/offers',
      tags: ['Offers'],
      summary: 'Get Offers',
      successDescription: 'Offers Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadOffer1Schema),
  getAccountsAccountIdParties: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/parties',
      tags: ['Parties'],
      summary: 'Get Parties',
      successDescription: 'Parties Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadParty3Schema),
  getAccountsAccountIdParty: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/party',
      tags: ['Parties'],
      summary: 'Get Parties',
      successDescription: 'Parties Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadParty2Schema),
  getAccountsAccountIdProduct: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/product',
      tags: ['Products'],
      summary: 'Get Products',
      successDescription: 'Products Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadProduct2Schema),
  getAccountsAccountIdScheduledPayments: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/scheduled-payments',
      tags: ['Scheduled Payments'],
      summary: 'Get Scheduled Payments',
      successDescription: 'Scheduled Payments Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadScheduledPayment3Schema),
  getAccountsAccountIdStandingOrders: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/standing-orders',
      tags: ['Standing Orders'],
      summary: 'Get Standing Orders',
      successDescription: 'Standing Orders Read',
    })
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadStandingOrder6Schema),
  getAccountsAccountIdStatements: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/statements',
      tags: ['Statements'],
      summary: 'Get Statements',
      successDescription: 'Statements Read',
    })
    .input(
      z.object({
        AccountId: z.string(),
        fromStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(OBReadStatement2Schema),
  getAccountsAccountIdStatementsStatementId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/statements/{StatementId}',
      tags: ['Statements'],
      summary: 'Get Statements',
      successDescription: 'Statements Read',
    })
    .input(z.object({ StatementId: z.string(), AccountId: z.string() }))
    .output(OBReadStatement2Schema),
  getAccountsAccountIdStatementsStatementIdFile: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/statements/{StatementId}/file',
      tags: ['Statements'],
      summary: 'Get Statements',
      successDescription: 'Statements Read',
    })
    .input(z.object({ StatementId: z.string(), AccountId: z.string() }))
    .output(FileSchema),
  getAccountsAccountIdStatementsStatementIdTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/statements/{StatementId}/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions',
      successDescription: 'Transactions Read',
    })
    .input(z.object({ StatementId: z.string(), AccountId: z.string() }))
    .output(OBReadTransaction6Schema),
  getAccountsAccountIdTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions',
      successDescription: 'Transactions Read',
    })
    .input(
      z.object({
        AccountId: z.string(),
        fromBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(OBReadTransaction6Schema),
  getBalances: oc
    .route({
      method: 'GET',
      path: '/balances',
      tags: ['Balances'],
      summary: 'Get Balances',
      successDescription: 'Balances Read',
    })
    .output(OBReadBalance1Schema),
  getBeneficiaries: oc
    .route({
      method: 'GET',
      path: '/beneficiaries',
      tags: ['Beneficiaries'],
      summary: 'Get Beneficiaries',
      successDescription: 'Beneficiaries Read',
    })
    .output(OBReadBeneficiary5Schema),
  getDirectDebits: oc
    .route({
      method: 'GET',
      path: '/direct-debits',
      tags: ['Direct Debits'],
      summary: 'Get Direct Debits',
      successDescription: 'Direct Debits Read',
    })
    .output(OBReadDirectDebit2Schema),
  getOffers: oc
    .route({
      method: 'GET',
      path: '/offers',
      tags: ['Offers'],
      summary: 'Get Offers',
      successDescription: 'Offers Read',
    })
    .output(OBReadOffer1Schema),
  getParty: oc
    .route({
      method: 'GET',
      path: '/party',
      tags: ['Parties'],
      summary: 'Get Parties',
      successDescription: 'Parties Read',
    })
    .output(OBReadParty2Schema),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      tags: ['Products'],
      summary: 'Get Products',
      successDescription: 'Products Read',
    })
    .output(OBReadProduct2Schema),
  getScheduledPayments: oc
    .route({
      method: 'GET',
      path: '/scheduled-payments',
      tags: ['Scheduled Payments'],
      summary: 'Get Scheduled Payments',
      successDescription: 'Scheduled Payments Read',
    })
    .output(OBReadScheduledPayment3Schema),
  getStandingOrders: oc
    .route({
      method: 'GET',
      path: '/standing-orders',
      tags: ['Standing Orders'],
      summary: 'Get Standing Orders',
      successDescription: 'Standing Orders Read',
    })
    .output(OBReadStandingOrder6Schema),
  getStatements: oc
    .route({
      method: 'GET',
      path: '/statements',
      tags: ['Statements'],
      summary: 'Get Statements',
      successDescription: 'Statements Read',
    })
    .input(
      z.object({
        fromStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(OBReadStatement2Schema),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions',
      successDescription: 'Transactions Read',
    })
    .input(
      z.object({
        fromBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toBookingDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(OBReadTransaction6Schema),
}
