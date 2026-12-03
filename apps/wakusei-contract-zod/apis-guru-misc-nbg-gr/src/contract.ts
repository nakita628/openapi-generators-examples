import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) }))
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
    .input(z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) })),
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
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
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
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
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
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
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
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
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
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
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
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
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
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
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
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        fromStatementDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
        toStatementDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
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
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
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
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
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
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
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
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        fromBookingDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
        toBookingDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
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
    .input(z.object({ sandboxId: z.string().nullable().meta({ description: 'Sandbox Id' }) }))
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
    .input(z.object({ sandboxId: z.string().nullable().meta({ description: 'Sandbox Id' }) })),
}
