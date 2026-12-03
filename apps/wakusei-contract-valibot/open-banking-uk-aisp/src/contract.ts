import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      tags: ['Account Access Consents'],
      summary: 'Create an Account Access Consent',
      description:
        'Enables an AISP to ask an ASPSP to create a new account-access-consent resource, by sending a copy of the consent to the ASPSP.',
      successStatus: 201,
      successDescription: 'Account Access Consents Created',
    })
    .input(OBReadConsent1Schema)
    .output(OBReadConsentResponse1Schema),
  getAccountAccessConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/account-access-consents/{ConsentId}',
      tags: ['Account Access Consents'],
      summary: 'Get an Account Access Consent',
      description: 'Enables an AISP to retrieve the status of an AIS consent.',
      successDescription: 'Account Access Consents Read',
    })
    .input(v.object({ ConsentId: v.string() }))
    .output(OBReadConsentResponse1Schema),
  deleteAccountAccessConsentsConsentId: oc
    .route({
      method: 'DELETE',
      path: '/account-access-consents/{ConsentId}',
      tags: ['Account Access Consents'],
      summary: 'Delete an Account Access Consent',
      description: 'Enables an AISP to inform the ASPSP that the PSU has revoked their consent.',
      successStatus: 204,
      successDescription: 'Account Access Consents Deleted',
    })
    .input(v.object({ ConsentId: v.string() })),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Get Accounts',
      description:
        "Enables an AISP to retrieve a list of a PSU's accounts and information about those account(s) that the PSU has consented to.",
      successDescription: 'Accounts Read',
    })
    .output(OBReadAccount6Schema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}',
      tags: ['Accounts'],
      summary: 'Get an Account by AccountId',
      description: 'Enables an AISP to retrieve information about a specific PSU account.',
      successDescription: 'Accounts Read',
    })
    .input(v.object({ AccountId: v.string() }))
    .output(OBReadAccount6Schema),
  getAccountsAccountIdBalances: oc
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
    .output(OBReadBalance1Schema),
  getAccountsAccountIdBeneficiaries: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/beneficiaries',
      tags: ['Beneficiaries'],
      summary: 'Get Beneficiaries for an AccountId',
      description:
        'Enables an AISP to retrieve Beneficiary information for a specific PSU account.',
      successDescription: 'Beneficiaries Read',
    })
    .input(v.object({ AccountId: v.string() }))
    .output(OBReadBeneficiary5Schema),
  getAccountsAccountIdDirectDebits: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/direct-debits',
      tags: ['Direct Debits'],
      summary: 'Get Direct Debits for an AccountId',
      description:
        'Enables an AISP to retrieve Direct Debit information for a specific PSU account.',
      successDescription: 'Direct Debits Read',
    })
    .input(v.object({ AccountId: v.string() }))
    .output(OBReadDirectDebit2Schema),
  getAccountsAccountIdOffers: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/offers',
      tags: ['Offers'],
      summary: 'Get Offers for an AccountId',
      description: 'Enables an AISP to retrieve any offer information for a specific PSU account.',
      successDescription: 'Offers Read',
    })
    .input(v.object({ AccountId: v.string() }))
    .output(OBReadOffer1Schema),
  getAccountsAccountIdParties: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/parties',
      tags: ['Parties'],
      summary: 'Get Parties for an AccountId',
      description:
        'Enables an AISP to retrieve details about the PSU account-holder(s)/operator(s).',
      successDescription: 'Parties Read',
    })
    .input(v.object({ AccountId: v.string() }))
    .output(OBReadParty3Schema),
  getAccountsAccountIdParty: oc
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
    .output(OBReadParty2Schema),
  getAccountsAccountIdProduct: oc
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
    .output(OBReadProduct2Schema),
  getAccountsAccountIdScheduledPayments: oc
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
    .output(OBReadScheduledPayment3Schema),
  getAccountsAccountIdStandingOrders: oc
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
    .output(OBReadStandingOrder6Schema),
  getAccountsAccountIdStatements: oc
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
    .output(OBReadStatement2Schema),
  getAccountsAccountIdStatementsStatementId: oc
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
    .output(OBReadStatement2Schema),
  getAccountsAccountIdStatementsStatementIdFile: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/statements/{StatementId}/file',
      tags: ['Statements'],
      summary: 'Get Statement file by StatementId for an AccountId',
      description: 'Enables an AISP to retrieve a non-json representation of a specific statement.',
      successDescription: 'Statements Read\n\nASPSP will specify all available content types\n',
    })
    .input(v.object({ StatementId: v.string(), AccountId: v.string() }))
    .output(FileSchema),
  getAccountsAccountIdStatementsStatementIdTransactions: oc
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
    .output(OBReadTransaction6Schema),
  getAccountsAccountIdTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AccountId}/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions for an AccountId',
      description:
        'Enables an AISP to retrieve transaction information for a specific PSU account.',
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
    .output(OBReadTransaction6Schema),
  getBalances: oc
    .route({
      method: 'GET',
      path: '/balances',
      tags: ['Balances'],
      summary: 'Get Balances',
      description:
        'Enables an AISP to retrieve balance information for account(s) that the PSU has consented to.',
      successDescription: 'Balances Read',
    })
    .output(OBReadBalance1Schema),
  getBeneficiaries: oc
    .route({
      method: 'GET',
      path: '/beneficiaries',
      tags: ['Beneficiaries'],
      summary: 'Get Beneficiaries',
      description:
        'Enables an AISP to retrieve Beneficiary information for account(s) that the PSU has consented to.',
      successDescription: 'Beneficiaries Read',
    })
    .output(OBReadBeneficiary5Schema),
  getDirectDebits: oc
    .route({
      method: 'GET',
      path: '/direct-debits',
      tags: ['Direct Debits'],
      summary: 'Get Direct Debits',
      description:
        'Enables an AISP to retrieve Direct Debit information for account(s) that the PSU has consented to.',
      successDescription: 'Direct Debits Read',
    })
    .output(OBReadDirectDebit2Schema),
  getOffers: oc
    .route({
      method: 'GET',
      path: '/offers',
      tags: ['Offers'],
      summary: 'Get Offers',
      description:
        'Enables an AISP to retrieve any offer information for account(s) that the PSU has consented to.',
      successDescription: 'Offers Read',
    })
    .output(OBReadOffer1Schema),
  getParty: oc
    .route({
      method: 'GET',
      path: '/party',
      tags: ['Parties'],
      summary: 'Get Party',
      description:
        'Retrieve details about the party that gave permission to the AISP to view an account(s).',
      successDescription: 'Parties Read',
    })
    .output(OBReadParty2Schema),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      tags: ['Products'],
      summary: 'Get Products',
      description:
        'Enables an AISP to retrieve the account product information for account(s) that the PSU has consented to.',
      successDescription: 'Products Read',
    })
    .output(OBReadProduct2Schema),
  getScheduledPayments: oc
    .route({
      method: 'GET',
      path: '/scheduled-payments',
      tags: ['Scheduled Payments'],
      summary: 'Get Scheduled Payments',
      description:
        'Enables an AISP to retrieve Scheduled Payment information for account(s) that the PSU has consented to.',
      successDescription: 'Scheduled Payments Read',
    })
    .output(OBReadScheduledPayment3Schema),
  getStandingOrders: oc
    .route({
      method: 'GET',
      path: '/standing-orders',
      tags: ['Standing Orders'],
      summary: 'Get Standing Orders',
      description:
        'Enables an AISP to retrieve Standing Order information for account(s) that the PSU has consented to.',
      successDescription: 'Standing Orders Read',
    })
    .output(OBReadStandingOrder6Schema),
  getStatements: oc
    .route({
      method: 'GET',
      path: '/statements',
      tags: ['Statements'],
      summary: 'Get Statements',
      description:
        'Enables an AISP to retrieve statement information for account(s) that the PSU has consented to.',
      successDescription: 'Statements Read',
    })
    .input(
      v.object({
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
    .output(OBReadStatement2Schema),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions',
      description:
        'Enables an AISP to retrieve transaction information for account(s) that the PSU has consented to.',
      successDescription: 'Transactions Read',
    })
    .input(
      v.object({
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
    .output(OBReadTransaction6Schema),
}
