import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  OBReadAccount5Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadConsent1Schema,
  OBReadConsentResponse1Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
  SandboxRequestSchema,
  SandboxSchema,
} from './components'

export const contract = {
  postAccountAccessConsents: oc
    .route({
      method: 'POST',
      path: '/account-access-consents',
      tags: ['AccountAccess'],
      summary: 'Create Account Access Consents',
      description: 'Create Account Access Consents',
      successStatus: 201,
      successDescription: 'Account Access Consents Created',
    })
    .input(OBReadConsent1Schema)
    .output(OBReadConsentResponse1Schema),
  getAccountAccessConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/account-access-consents/{consentId}',
      tags: ['AccountAccess'],
      summary: 'Get Account Access Consents',
      description: 'Get Account Access Consents by Consent ID',
      successDescription: 'Account Access Consents Read',
    })
    .input(v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }))
    .output(OBReadConsentResponse1Schema),
  deleteAccountAccessConsentsConsentId: oc
    .route({
      method: 'DELETE',
      path: '/account-access-consents/{consentId}',
      tags: ['AccountAccess'],
      summary: 'Delete Account Access Consents',
      description: 'Delete Account Access Consents by Consent ID',
      successStatus: 204,
      successDescription: 'Account Access Consents Deleted',
    })
    .input(v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) })),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Get Accounts',
      description: 'Get Accounts',
      successDescription: 'Accounts Read',
    })
    .output(OBReadAccount5Schema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}',
      tags: ['Accounts'],
      summary: 'Get Accounts',
      description: 'Get Accounts by Account ID',
      successDescription: 'Accounts Read',
    })
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadAccount5Schema),
  getAccountsAccountIdBalances: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/balances',
      tags: ['Balances'],
      summary: 'Get Balances',
      description: 'Get Balances by Account ID',
      successDescription: 'Balances Read',
    })
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadBalance1Schema),
  getAccountsAccountIdBeneficiaries: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/beneficiaries',
      tags: ['Beneficiaries'],
      summary: 'Get Beneficiaries',
      description: 'Get Beneficiaries by Account ID',
      successDescription: 'Beneficiaries Read',
    })
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadBeneficiary5Schema),
  getAccountsAccountIdParties: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/parties',
      tags: ['Parties'],
      summary: 'Get Parties',
      description: 'Get Parties by Account ID',
      successDescription: 'Party Read',
    })
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadParty3Schema),
  getAccountsAccountIdParty: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/party',
      tags: ['Parties'],
      summary: 'Get Party',
      description: 'Get Party by Account ID',
      successDescription: 'Party Read',
    })
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadParty2Schema),
  getAccountsAccountIdScheduledPayments: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/scheduled-payments',
      tags: ['ScheduledPayments'],
      summary: 'Get Scheduled Payments',
      description: 'Get Scheduled Payments by Account ID',
      successDescription: 'Scheduled Payments Read',
    })
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadScheduledPayment3Schema),
  getAccountsAccountIdStandingOrders: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/standing-orders',
      tags: ['StandingOrders'],
      summary: 'Get Standing Orders',
      description: 'Get Standing Orders by Account ID',
      successDescription: 'Standing Orders Read',
    })
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadStandingOrder6Schema),
  getAccountsAccountIdStatements: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/statements',
      tags: ['Statements'],
      summary: 'Get Statements',
      description: 'Get Statements by Account ID',
      successDescription: 'Statements Read',
    })
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        fromStatementDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
        toStatementDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
      }),
    )
    .output(OBReadStatement2Schema),
  getAccountsAccountIdStatementsStatementId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/statements/{statementId}',
      tags: ['Statements'],
      summary: 'Get Statements',
      description: 'Get Statements by Account ID and Statement ID',
      successDescription: 'Statements Read',
    })
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    )
    .output(OBReadStatement2Schema),
  getAccountsAccountIdStatementsStatementIdFile: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/statements/{statementId}/file',
      tags: ['Statements'],
      summary: 'Get Statements',
      description: 'Get Statement PDF File by Account ID and Statement ID',
      successDescription: 'Statements Read',
    })
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    ),
  getAccountsAccountIdStatementsStatementIdTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/statements/{statementId}/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions',
      description: 'Get Transactions by Account ID and Statement ID',
      successDescription: 'Transactions Read',
    })
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    )
    .output(OBReadTransaction6Schema),
  getAccountsAccountIdTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/transactions',
      tags: ['Transactions'],
      summary: 'Get Transactions',
      description: 'Get Transactions by Account ID',
      successDescription: 'Transactions Read',
    })
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        fromBookingDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
        toBookingDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
      }),
    )
    .output(OBReadTransaction6Schema),
  getParty: oc
    .route({
      method: 'GET',
      path: '/party',
      tags: ['Parties'],
      summary: 'Get Party',
      description: 'Get Party',
      successDescription: 'Party Read',
    })
    .output(OBReadParty2Schema),
  postSandbox: oc
    .route({
      method: 'POST',
      path: '/sandbox',
      tags: ['Sandbox'],
      summary: 'Create Sandbox',
      description: 'Create Sandbox',
      successStatus: 201,
    })
    .input(SandboxRequestSchema)
    .output(SandboxSchema),
  putSandbox: oc
    .route({
      method: 'PUT',
      path: '/sandbox',
      tags: ['Sandbox'],
      summary: 'Import Sandbox',
      description: 'Import Sandbox',
      successStatus: 204,
    })
    .input(SandboxSchema),
  getSandboxSandboxId: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}',
      tags: ['Sandbox'],
      summary: 'Export Sandbox',
      description: 'Export Sandbox',
    })
    .input(v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }))
    .output(SandboxSchema),
  deleteSandboxSandboxId: oc
    .route({
      method: 'DELETE',
      path: '/sandbox/{sandboxId}',
      tags: ['Sandbox'],
      summary: 'Delete Sandbox',
      description: 'Delete Sandbox',
      successStatus: 204,
    })
    .input(v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) })),
}
