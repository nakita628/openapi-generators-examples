import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountListSchema,
  AccountNumberListSchema,
  AccountNumberSchema,
  AccountSchema,
  AccountStatementListSchema,
  AccountStatementSchema,
  AccountTransferListSchema,
  AccountTransferSchema,
  AchPrenotificationListSchema,
  AchPrenotificationSchema,
  AchTransferListSchema,
  AchTransferSchema,
  CardDetailsSchema,
  CardDisputeListSchema,
  CardDisputeSchema,
  CardListSchema,
  CardProfileListSchema,
  CardProfileSchema,
  CardSchema,
  CheckDepositListSchema,
  CheckDepositSchema,
  CheckTransferListSchema,
  CheckTransferSchema,
  CreateACardDisputeParametersSchema,
  CreateACardParametersSchema,
  CreateACardProfileParametersSchema,
  CreateACheckDepositParametersSchema,
  CreateACheckTransferParametersSchema,
  CreateALimitParametersSchema,
  CreateAWireDrawdownRequestParametersSchema,
  CreateAWireTransferParametersSchema,
  CreateAnAccountNumberParametersSchema,
  CreateAnAccountParametersSchema,
  CreateAnAccountTransferParametersSchema,
  CreateAnAchPrenotificationParametersSchema,
  CreateAnAchReturnParametersSchema,
  CreateAnAchTransferParametersSchema,
  CreateAnEntityParametersSchema,
  CreateAnEventSubscriptionParametersSchema,
  CreateAnExternalAccountParametersSchema,
  DeclinedTransactionListSchema,
  DeclinedTransactionSchema,
  DigitalWalletTokenListSchema,
  DigitalWalletTokenSchema,
  DocumentListSchema,
  DocumentSchema,
  EntityListSchema,
  EntitySchema,
  EventListSchema,
  EventSchema,
  EventSubscriptionListSchema,
  EventSubscriptionSchema,
  ExternalAccountListSchema,
  ExternalAccountSchema,
  FileListSchema,
  FileSchema,
  GroupSchema,
  InboundAchTransferReturnListSchema,
  InboundAchTransferReturnSchema,
  InboundAchTransferSimulationResultSchema,
  InboundCardAuthorizationSimulationResultSchema,
  InboundDigitalWalletTokenRequestSimulationResultSchema,
  InboundRealTimePaymentsTransferSimulationResultSchema,
  InboundWireDrawdownRequestListSchema,
  InboundWireDrawdownRequestSchema,
  InboundWireTransferSimulationResultSchema,
  LimitListSchema,
  LimitSchema,
  OauthConnectionListSchema,
  OauthConnectionSchema,
  PendingTransactionListSchema,
  PendingTransactionSchema,
  RealTimeDecisionSchema,
  RoutingNumberListSchema,
  SimulateARealTimePaymentsTransferToYourAccountParametersSchema,
  SimulateARefundOnACardParametersSchema,
  SimulateATaxDocumentBeingCreatedParametersSchema,
  SimulateAWireTransferToYourAccountParametersSchema,
  SimulateAnAccountStatementBeingCreatedParametersSchema,
  SimulateAnAchTransferToYourAccountParametersSchema,
  SimulateAnAuthorizationOnACardParametersSchema,
  SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema,
  SimulateDigitalWalletProvisioningForACardParametersSchema,
  SimulateSettlingACardAuthorizationParametersSchema,
  TransactionListSchema,
  TransactionSchema,
  WireDrawdownRequestListSchema,
  WireDrawdownRequestSchema,
  WireTransferListSchema,
  WireTransferSchema,
} from './components'

export const contract = {
  getAccountNumbers: oc
    .route({
      method: 'GET',
      path: '/account_numbers',
      summary: 'List Account Numbers',
      successDescription: 'Account Number List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'disabled', 'canceled']),
            v.description('The status to retrieve Account Numbers for.'),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Account Numbers to those belonging to the specified Account.'),
          ),
        ),
      }),
    )
    .output(AccountNumberListSchema),
  postAccountNumbers: oc
    .route({
      method: 'POST',
      path: '/account_numbers',
      summary: 'Create an Account Number',
      successDescription: 'Account Number',
    })
    .input(CreateAnAccountNumberParametersSchema)
    .output(AccountNumberSchema),
  getAccountNumbersAccountNumberId: oc
    .route({
      method: 'GET',
      path: '/account_numbers/{account_number_id}',
      summary: 'Retrieve an Account Number',
      successDescription: 'Account Number',
    })
    .input(
      v.object({
        account_number_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Number to retrieve.'),
        ),
      }),
    )
    .output(AccountNumberSchema),
  patchAccountNumbersAccountNumberId: oc
    .route({
      method: 'PATCH',
      path: '/account_numbers/{account_number_id}',
      summary: 'Update an Account Number',
      successDescription: 'Account Number',
    })
    .input(
      v.object({
        account_number_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Number.'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The name you choose for the Account Number.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'disabled', 'canceled']),
            v.description('This indicates if transfers can be made to the Account Number.'),
          ),
        ),
      }),
    )
    .output(AccountNumberSchema),
  getAccountStatements: oc
    .route({
      method: 'GET',
      path: '/account_statements',
      summary: 'List Account Statements',
      successDescription: 'Account Statement List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Account Statements to those belonging to the specified Account.'),
          ),
        ),
        'statement_period_start.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'statement_period_start.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'statement_period_start.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'statement_period_start.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(AccountStatementListSchema),
  getAccountStatementsAccountStatementId: oc
    .route({
      method: 'GET',
      path: '/account_statements/{account_statement_id}',
      summary: 'Retrieve an Account Statement',
      successDescription: 'Account Statement',
    })
    .input(
      v.object({
        account_statement_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Statement to retrieve.'),
        ),
      }),
    )
    .output(AccountStatementSchema),
  getAccountTransfers: oc
    .route({
      method: 'GET',
      path: '/account_transfers',
      summary: 'List Account Transfers',
      successDescription: 'Account Transfer List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter Account Transfers to those that originated from the specified Account.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(AccountTransferListSchema),
  postAccountTransfers: oc
    .route({
      method: 'POST',
      path: '/account_transfers',
      summary: 'Create an Account Transfer',
      successDescription: 'Account Transfer',
    })
    .input(CreateAnAccountTransferParametersSchema)
    .output(AccountTransferSchema),
  getAccountTransfersAccountTransferId: oc
    .route({
      method: 'GET',
      path: '/account_transfers/{account_transfer_id}',
      summary: 'Retrieve an Account Transfer',
      successDescription: 'Account Transfer',
    })
    .input(
      v.object({
        account_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Transfer.'),
        ),
      }),
    )
    .output(AccountTransferSchema),
  postAccountTransfersAccountTransferIdApprove: oc
    .route({
      method: 'POST',
      path: '/account_transfers/{account_transfer_id}/approve',
      summary: 'Approve an Account Transfer',
      successDescription: 'Account Transfer',
    })
    .input(
      v.object({
        account_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Transfer to approve.'),
        ),
      }),
    )
    .output(AccountTransferSchema),
  postAccountTransfersAccountTransferIdCancel: oc
    .route({
      method: 'POST',
      path: '/account_transfers/{account_transfer_id}/cancel',
      summary: 'Cancel an Account Transfer',
      successDescription: 'Account Transfer',
    })
    .input(
      v.object({
        account_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the pending Account Transfer to cancel.'),
        ),
      }),
    )
    .output(AccountTransferSchema),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      summary: 'List Accounts',
      successDescription: 'Account List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        entity_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Accounts for those belonging to the specified Entity.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['open', 'closed']),
            v.description('Filter Accounts for those with the specified status.'),
          ),
        ),
      }),
    )
    .output(AccountListSchema),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      summary: 'Create an Account',
      successDescription: 'Account',
    })
    .input(CreateAnAccountParametersSchema)
    .output(AccountSchema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}',
      summary: 'Retrieve an Account',
      successDescription: 'Account',
    })
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to retrieve.')),
      }),
    )
    .output(AccountSchema),
  patchAccountsAccountId: oc
    .route({
      method: 'PATCH',
      path: '/accounts/{account_id}',
      summary: 'Update an Account',
      successDescription: 'Account',
    })
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to update.')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The new name of the Account.'),
          ),
        ),
      }),
    )
    .output(AccountSchema),
  postAccountsAccountIdClose: oc
    .route({
      method: 'POST',
      path: '/accounts/{account_id}/close',
      summary: 'Close an Account',
      successDescription: 'Account',
    })
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to close.')),
      }),
    )
    .output(AccountSchema),
  getAchPrenotifications: oc
    .route({
      method: 'GET',
      path: '/ach_prenotifications',
      summary: 'List ACH Prenotifications',
      successDescription: 'ACH Prenotification List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(AchPrenotificationListSchema),
  postAchPrenotifications: oc
    .route({
      method: 'POST',
      path: '/ach_prenotifications',
      summary: 'Create an ACH Prenotification',
      successDescription: 'ACH Prenotification',
    })
    .input(CreateAnAchPrenotificationParametersSchema)
    .output(AchPrenotificationSchema),
  getAchPrenotificationsAchPrenotificationId: oc
    .route({
      method: 'GET',
      path: '/ach_prenotifications/{ach_prenotification_id}',
      summary: 'Retrieve an ACH Prenotification',
      successDescription: 'ACH Prenotification',
    })
    .input(
      v.object({
        ach_prenotification_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Prenotification to retrieve.'),
        ),
      }),
    )
    .output(AchPrenotificationSchema),
  getAchTransfers: oc
    .route({
      method: 'GET',
      path: '/ach_transfers',
      summary: 'List ACH Transfers',
      successDescription: 'ACH Transfer List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter ACH Transfers to those that originated from the specified Account.',
            ),
          ),
        ),
        external_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter ACH Transfers to those made to the specified External Account.'),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(AchTransferListSchema),
  postAchTransfers: oc
    .route({
      method: 'POST',
      path: '/ach_transfers',
      summary: 'Create an ACH Transfer',
      successDescription: 'ACH Transfer',
    })
    .input(CreateAnAchTransferParametersSchema)
    .output(AchTransferSchema),
  getAchTransfersAchTransferId: oc
    .route({
      method: 'GET',
      path: '/ach_transfers/{ach_transfer_id}',
      summary: 'Retrieve an ACH Transfer',
      successDescription: 'ACH Transfer',
    })
    .input(
      v.object({
        ach_transfer_id: v.pipe(v.string(), v.description('The identifier of the ACH Transfer.')),
      }),
    )
    .output(AchTransferSchema),
  postAchTransfersAchTransferIdApprove: oc
    .route({
      method: 'POST',
      path: '/ach_transfers/{ach_transfer_id}/approve',
      summary: 'Approve an ACH Transfer',
      description: 'Approves an ACH Transfer in a pending_approval state.',
      successDescription: 'ACH Transfer',
    })
    .input(
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Transfer to approve.'),
        ),
      }),
    )
    .output(AchTransferSchema),
  postAchTransfersAchTransferIdCancel: oc
    .route({
      method: 'POST',
      path: '/ach_transfers/{ach_transfer_id}/cancel',
      summary: 'Cancel a pending ACH Transfer',
      description: 'Cancels an ACH Transfer in a pending_approval state.',
      successDescription: 'ACH Transfer',
    })
    .input(
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the pending ACH Transfer to cancel.'),
        ),
      }),
    )
    .output(AchTransferSchema),
  getCardDisputes: oc
    .route({
      method: 'GET',
      path: '/card_disputes',
      summary: 'List Card Disputes',
      successDescription: 'Card Dispute List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'status.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending_reviewing', 'accepted', 'rejected'])),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
      }),
    )
    .output(CardDisputeListSchema),
  postCardDisputes: oc
    .route({
      method: 'POST',
      path: '/card_disputes',
      summary: 'Create a Card Dispute',
      successDescription: 'Card Dispute',
    })
    .input(CreateACardDisputeParametersSchema)
    .output(CardDisputeSchema),
  getCardDisputesCardDisputeId: oc
    .route({
      method: 'GET',
      path: '/card_disputes/{card_dispute_id}',
      summary: 'Retrieve a Card Dispute',
      successDescription: 'Card Dispute',
    })
    .input(
      v.object({
        card_dispute_id: v.pipe(v.string(), v.description('The identifier of the Card Dispute.')),
      }),
    )
    .output(CardDisputeSchema),
  getCardProfiles: oc
    .route({
      method: 'GET',
      path: '/card_profiles',
      summary: 'List Card Profiles',
      successDescription: 'Card Profile List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        'status.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending', 'rejected', 'active', 'archived'])),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
      }),
    )
    .output(CardProfileListSchema),
  postCardProfiles: oc
    .route({
      method: 'POST',
      path: '/card_profiles',
      summary: 'Create a Card Profile',
      successDescription: 'Card Profile',
    })
    .input(CreateACardProfileParametersSchema)
    .output(CardProfileSchema),
  getCardProfilesCardProfileId: oc
    .route({
      method: 'GET',
      path: '/card_profiles/{card_profile_id}',
      summary: 'Retrieve a Card Profile',
      successDescription: 'Card Profile',
    })
    .input(
      v.object({
        card_profile_id: v.pipe(v.string(), v.description('The identifier of the Card Profile.')),
      }),
    )
    .output(CardProfileSchema),
  getCards: oc
    .route({
      method: 'GET',
      path: '/cards',
      summary: 'List Cards',
      successDescription: 'Card List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Cards to ones belonging to the specified Account.'),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(CardListSchema),
  postCards: oc
    .route({ method: 'POST', path: '/cards', summary: 'Create a Card', successDescription: 'Card' })
    .input(CreateACardParametersSchema)
    .output(CardSchema),
  getCardsCardId: oc
    .route({
      method: 'GET',
      path: '/cards/{card_id}',
      summary: 'Retrieve a Card',
      successDescription: 'Card',
    })
    .input(v.object({ card_id: v.pipe(v.string(), v.description('The identifier of the Card.')) }))
    .output(CardSchema),
  patchCardsCardId: oc
    .route({
      method: 'PATCH',
      path: '/cards/{card_id}',
      summary: 'Update a Card',
      successDescription: 'Card',
    })
    .input(
      v.object({
        card_id: v.pipe(v.string(), v.description('The card identifier.')),
        billing_address: v.optional(
          v.pipe(
            v.object({
              city: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The city of the billing address.'),
              ),
              line1: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The first line of the billing address.'),
              ),
              line2: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description('The second line of the billing address.'),
                ),
              ),
              postal_code: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The postal code of the billing address.'),
              ),
              state: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The US state of the billing address.'),
              ),
            }),
            v.description("The card's updated billing address."),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The description you choose to give the card.'),
          ),
        ),
        digital_wallet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                card_profile_id: v.pipe(
                  v.string(),
                  v.description(
                    'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description(
                    'An email address that can be used to verify the cardholder via one-time passcode over email.',
                  ),
                ),
                phone: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description(
                    'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                  ),
                ),
              }),
            ),
            v.description(
              'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'disabled', 'canceled']),
            v.description('The status to update the Card with.'),
          ),
        ),
      }),
    )
    .output(CardSchema),
  getCardsCardIdDetails: oc
    .route({
      method: 'GET',
      path: '/cards/{card_id}/details',
      summary: 'Retrieve sensitive details for a Card',
      successDescription: 'Card Details',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.description('The identifier of the Card to retrieve details for.'),
        ),
      }),
    )
    .output(CardDetailsSchema),
  getCheckDeposits: oc
    .route({
      method: 'GET',
      path: '/check_deposits',
      summary: 'List Check Deposits',
      successDescription: 'Check Deposit List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Check Deposits to those belonging to the specified Account.'),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(CheckDepositListSchema),
  postCheckDeposits: oc
    .route({
      method: 'POST',
      path: '/check_deposits',
      summary: 'Create a Check Deposit',
      successDescription: 'Check Deposit',
    })
    .input(CreateACheckDepositParametersSchema)
    .output(CheckDepositSchema),
  getCheckDepositsCheckDepositId: oc
    .route({
      method: 'GET',
      path: '/check_deposits/{check_deposit_id}',
      summary: 'Retrieve a Check Deposit',
      successDescription: 'Check Deposit',
    })
    .input(
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit to retrieve.'),
        ),
      }),
    )
    .output(CheckDepositSchema),
  getCheckTransfers: oc
    .route({
      method: 'GET',
      path: '/check_transfers',
      summary: 'List Check Transfers',
      successDescription: 'Check Transfer List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter Check Transfers to those that originated from the specified Account.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(CheckTransferListSchema),
  postCheckTransfers: oc
    .route({
      method: 'POST',
      path: '/check_transfers',
      summary: 'Create a Check Transfer',
      successDescription: 'Check Transfer',
    })
    .input(CreateACheckTransferParametersSchema)
    .output(CheckTransferSchema),
  getCheckTransfersCheckTransferId: oc
    .route({
      method: 'GET',
      path: '/check_transfers/{check_transfer_id}',
      summary: 'Retrieve a Check Transfer',
      successDescription: 'Check Transfer',
    })
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer.'),
        ),
      }),
    )
    .output(CheckTransferSchema),
  postCheckTransfersCheckTransferIdApprove: oc
    .route({
      method: 'POST',
      path: '/check_transfers/{check_transfer_id}/approve',
      summary: 'Approve a Check Transfer',
      successDescription: 'Check Transfer',
    })
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer to approve.'),
        ),
      }),
    )
    .output(CheckTransferSchema),
  postCheckTransfersCheckTransferIdCancel: oc
    .route({
      method: 'POST',
      path: '/check_transfers/{check_transfer_id}/cancel',
      summary: 'Cancel a pending Check Transfer',
      successDescription: 'Check Transfer',
    })
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the pending Check Transfer to cancel.'),
        ),
      }),
    )
    .output(CheckTransferSchema),
  postCheckTransfersCheckTransferIdStopPayment: oc
    .route({
      method: 'POST',
      path: '/check_transfers/{check_transfer_id}/stop_payment',
      summary: 'Request a stop payment on a Check Transfer',
      successDescription: 'Check Transfer',
    })
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer.'),
        ),
      }),
    )
    .output(CheckTransferSchema),
  getDeclinedTransactions: oc
    .route({
      method: 'GET',
      path: '/declined_transactions',
      summary: 'List Declined Transactions',
      successDescription: 'Declined Transaction List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter Declined Transactions to ones belonging to the specified Account.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        route_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter Declined Transactions to those belonging to the specified route.',
            ),
          ),
        ),
      }),
    )
    .output(DeclinedTransactionListSchema),
  getDeclinedTransactionsDeclinedTransactionId: oc
    .route({
      method: 'GET',
      path: '/declined_transactions/{declined_transaction_id}',
      summary: 'Retrieve a Declined Transaction',
      successDescription: 'Declined Transaction',
    })
    .input(
      v.object({
        declined_transaction_id: v.pipe(
          v.string(),
          v.description('The identifier of the Declined Transaction.'),
        ),
      }),
    )
    .output(DeclinedTransactionSchema),
  getDigitalWalletTokens: oc
    .route({
      method: 'GET',
      path: '/digital_wallet_tokens',
      summary: 'List Digital Wallet Tokens',
      successDescription: 'Digital Wallet Token List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        card_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Digital Wallet Tokens to ones belonging to the specified Card.'),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(DigitalWalletTokenListSchema),
  getDigitalWalletTokensDigitalWalletTokenId: oc
    .route({
      method: 'GET',
      path: '/digital_wallet_tokens/{digital_wallet_token_id}',
      summary: 'Retrieve a Digital Wallet Token',
      successDescription: 'Digital Wallet Token',
    })
    .input(
      v.object({
        digital_wallet_token_id: v.pipe(
          v.string(),
          v.description('The identifier of the Digital Wallet Token.'),
        ),
      }),
    )
    .output(DigitalWalletTokenSchema),
  getDocuments: oc
    .route({
      method: 'GET',
      path: '/documents',
      summary: 'List Documents',
      successDescription: 'Document List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        entity_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Documents to ones belonging to the specified Entity.'),
          ),
        ),
        'category.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('form_1099_int')),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentListSchema),
  getDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/documents/{document_id}',
      summary: 'Retrieve a Document',
      successDescription: 'Document',
    })
    .input(
      v.object({
        document_id: v.pipe(
          v.string(),
          v.description('The identifier of the Document to retrieve.'),
        ),
      }),
    )
    .output(DocumentSchema),
  getEntities: oc
    .route({
      method: 'GET',
      path: '/entities',
      summary: 'List Entities',
      successDescription: 'Entity List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
      }),
    )
    .output(EntityListSchema),
  postEntities: oc
    .route({
      method: 'POST',
      path: '/entities',
      summary: 'Create an Entity',
      successDescription: 'Entity',
    })
    .input(CreateAnEntityParametersSchema)
    .output(EntitySchema),
  getEntitiesEntityId: oc
    .route({
      method: 'GET',
      path: '/entities/{entity_id}',
      summary: 'Retrieve an Entity',
      successDescription: 'Entity',
    })
    .input(
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
      }),
    )
    .output(EntitySchema),
  postEntitiesEntityIdSupplementalDocuments: oc
    .route({
      method: 'POST',
      path: '/entities/{entity_id}/supplemental_documents',
      summary: 'Create a supplemental document for an Entity',
      successDescription: 'Entity',
    })
    .input(
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
        file_id: v.pipe(
          v.string(),
          v.description('The identifier of the File containing the document.'),
        ),
      }),
    )
    .output(EntitySchema),
  getEventSubscriptions: oc
    .route({
      method: 'GET',
      path: '/event_subscriptions',
      summary: 'List Event Subscriptions',
      successDescription: 'Event Subscription List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
      }),
    )
    .output(EventSubscriptionListSchema),
  postEventSubscriptions: oc
    .route({
      method: 'POST',
      path: '/event_subscriptions',
      summary: 'Create an Event Subscription',
      successDescription: 'Event Subscription',
    })
    .input(CreateAnEventSubscriptionParametersSchema)
    .output(EventSubscriptionSchema),
  getEventSubscriptionsEventSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/event_subscriptions/{event_subscription_id}',
      summary: 'Retrieve an Event Subscription',
      successDescription: 'Event Subscription',
    })
    .input(
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
      }),
    )
    .output(EventSubscriptionSchema),
  patchEventSubscriptionsEventSubscriptionId: oc
    .route({
      method: 'PATCH',
      path: '/event_subscriptions/{event_subscription_id}',
      summary: 'Update an Event Subscription',
      successDescription: 'Event Subscription',
    })
    .input(
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'disabled', 'deleted']),
            v.description('The status to update the Event Subscription with.'),
          ),
        ),
      }),
    )
    .output(EventSubscriptionSchema),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      summary: 'List Events',
      successDescription: 'Event List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'category.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'account.created',
                  'account.updated',
                  'account_number.created',
                  'account_number.updated',
                  'account_statement.created',
                  'account_transfer.created',
                  'account_transfer.updated',
                  'ach_prenotification.created',
                  'ach_prenotification.updated',
                  'ach_transfer.created',
                  'ach_transfer.updated',
                  'card.created',
                  'card.updated',
                  'card_dispute.created',
                  'card_dispute.updated',
                  'check_deposit.created',
                  'check_deposit.updated',
                  'check_transfer.created',
                  'check_transfer.updated',
                  'declined_transaction.created',
                  'digital_wallet_token.created',
                  'digital_wallet_token.updated',
                  'document.created',
                  'entity.created',
                  'entity.updated',
                  'external_account.created',
                  'file.created',
                  'group.updated',
                  'group.heartbeat',
                  'inbound_ach_transfer_return.created',
                  'inbound_ach_transfer_return.updated',
                  'inbound_wire_drawdown_request.created',
                  'oauth_connection.created',
                  'oauth_connection.deactivated',
                  'pending_transaction.created',
                  'pending_transaction.updated',
                  'real_time_decision.card_authorization_requested',
                  'real_time_decision.digital_wallet_token_requested',
                  'real_time_decision.digital_wallet_authentication_requested',
                  'real_time_payments_transfer.created',
                  'real_time_payments_transfer.updated',
                  'real_time_payments_request_for_payment.created',
                  'real_time_payments_request_for_payment.updated',
                  'transaction.created',
                  'wire_drawdown_request.created',
                  'wire_drawdown_request.updated',
                  'wire_transfer.created',
                  'wire_transfer.updated',
                ]),
              ),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
        associated_object_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter Events to those belonging to the object with the provided identifier.',
            ),
          ),
        ),
      }),
    )
    .output(EventListSchema),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}',
      summary: 'Retrieve an Event',
      successDescription: 'Event',
    })
    .input(
      v.object({ event_id: v.pipe(v.string(), v.description('The identifier of the Event.')) }),
    )
    .output(EventSchema),
  getExternalAccounts: oc
    .route({
      method: 'GET',
      path: '/external_accounts',
      summary: 'List External Accounts',
      successDescription: 'External Account List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        'status.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['active', 'archived'])),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
      }),
    )
    .output(ExternalAccountListSchema),
  postExternalAccounts: oc
    .route({
      method: 'POST',
      path: '/external_accounts',
      summary: 'Create an External Account',
      successDescription: 'External Account',
    })
    .input(CreateAnExternalAccountParametersSchema)
    .output(ExternalAccountSchema),
  getExternalAccountsExternalAccountId: oc
    .route({
      method: 'GET',
      path: '/external_accounts/{external_account_id}',
      summary: 'Retrieve an External Account',
      successDescription: 'External Account',
    })
    .input(
      v.object({
        external_account_id: v.pipe(
          v.string(),
          v.description('The identifier of the External Account.'),
        ),
      }),
    )
    .output(ExternalAccountSchema),
  patchExternalAccountsExternalAccountId: oc
    .route({
      method: 'PATCH',
      path: '/external_accounts/{external_account_id}',
      summary: 'Update an External Account',
      successDescription: 'External Account',
    })
    .input(
      v.object({
        external_account_id: v.pipe(v.string(), v.description('The external account identifier.')),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The description you choose to give the external account.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'archived']),
            v.description('The status of the External Account.'),
          ),
        ),
      }),
    )
    .output(ExternalAccountSchema),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      summary: 'List Files',
      successDescription: 'File List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'purpose.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'check_image_front',
                  'check_image_back',
                  'form_1099_int',
                  'form_ss_4',
                  'identity_document',
                  'increase_statement',
                  'other',
                  'trust_formation_document',
                  'digital_wallet_artwork',
                  'digital_wallet_app_icon',
                  'entity_supplemental_document',
                ]),
              ),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
      }),
    )
    .output(FileListSchema),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      summary: 'Create a File',
      description:
        "To upload a file to Increase, you'll need to send a request of Content-Type `multipart/form-data`. The request should contain the file you would like to upload, as well as the parameters for creating a file.",
      successDescription: 'File',
    })
    .output(FileSchema),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}',
      summary: 'Retrieve a File',
      successDescription: 'File',
    })
    .input(v.object({ file_id: v.pipe(v.string(), v.description('The identifier of the File.')) }))
    .output(FileSchema),
  getGroupsCurrent: oc
    .route({
      method: 'GET',
      path: '/groups/current',
      summary: 'Retrieve Group details',
      description: 'Returns details for the currently authenticated Group.',
      successDescription: 'Group',
    })
    .output(GroupSchema),
  getInboundAchTransferReturns: oc
    .route({
      method: 'GET',
      path: '/inbound_ach_transfer_returns',
      summary: 'List Inbound ACH Transfer Returns',
      successDescription: 'Inbound ACH Transfer Return List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
      }),
    )
    .output(InboundAchTransferReturnListSchema),
  postInboundAchTransferReturns: oc
    .route({
      method: 'POST',
      path: '/inbound_ach_transfer_returns',
      summary: 'Create an ACH Return',
      successDescription: 'Inbound ACH Transfer Return',
    })
    .input(CreateAnAchReturnParametersSchema)
    .output(InboundAchTransferReturnSchema),
  getInboundAchTransferReturnsInboundAchTransferReturnId: oc
    .route({
      method: 'GET',
      path: '/inbound_ach_transfer_returns/{inbound_ach_transfer_return_id}',
      summary: 'Retrieve an Inbound ACH Transfer Return',
      successDescription: 'Inbound ACH Transfer Return',
    })
    .input(
      v.object({
        inbound_ach_transfer_return_id: v.pipe(
          v.string(),
          v.description('The identifier of the Inbound ACH Transfer Return to retrieve.'),
        ),
      }),
    )
    .output(InboundAchTransferReturnSchema),
  getInboundWireDrawdownRequests: oc
    .route({
      method: 'GET',
      path: '/inbound_wire_drawdown_requests',
      summary: 'List Inbound Wire Drawdown Requests',
      successDescription: 'Inbound Wire Drawdown Request List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
      }),
    )
    .output(InboundWireDrawdownRequestListSchema),
  getInboundWireDrawdownRequestsInboundWireDrawdownRequestId: oc
    .route({
      method: 'GET',
      path: '/inbound_wire_drawdown_requests/{inbound_wire_drawdown_request_id}',
      summary: 'Retrieve an Inbound Wire Drawdown Request',
      successDescription: 'Inbound Wire Drawdown Request',
    })
    .input(
      v.object({
        inbound_wire_drawdown_request_id: v.pipe(
          v.string(),
          v.description('The identifier of the Inbound Wire Drawdown Request to retrieve.'),
        ),
      }),
    )
    .output(InboundWireDrawdownRequestSchema),
  getLimits: oc
    .route({
      method: 'GET',
      path: '/limits',
      summary: 'List Limits',
      successDescription: 'Limit List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The model to retrieve limits for.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The status to retrieve limits for.'),
          ),
        ),
      }),
    )
    .output(LimitListSchema),
  postLimits: oc
    .route({
      method: 'POST',
      path: '/limits',
      summary: 'Create a Limit',
      successDescription: 'Limit',
    })
    .input(CreateALimitParametersSchema)
    .output(LimitSchema),
  getLimitsLimitId: oc
    .route({
      method: 'GET',
      path: '/limits/{limit_id}',
      summary: 'Retrieve a Limit',
      successDescription: 'Limit',
    })
    .input(
      v.object({
        limit_id: v.pipe(v.string(), v.description('The identifier of the Limit to retrieve.')),
      }),
    )
    .output(LimitSchema),
  patchLimitsLimitId: oc
    .route({
      method: 'PATCH',
      path: '/limits/{limit_id}',
      summary: 'Update a Limit',
      successDescription: 'Limit',
    })
    .input(
      v.object({
        limit_id: v.pipe(v.string(), v.description('The limit to update.')),
        status: v.pipe(
          v.picklist(['inactive', 'active']),
          v.description('The status to update the limit with.'),
        ),
      }),
    )
    .output(LimitSchema),
  getOauthConnections: oc
    .route({
      method: 'GET',
      path: '/oauth_connections',
      summary: 'List OAuth Connections',
      successDescription: 'OAuth Connection List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
      }),
    )
    .output(OauthConnectionListSchema),
  getOauthConnectionsOauthConnectionId: oc
    .route({
      method: 'GET',
      path: '/oauth_connections/{oauth_connection_id}',
      summary: 'Retrieve an OAuth Connection',
      successDescription: 'OAuth Connection',
    })
    .input(
      v.object({
        oauth_connection_id: v.pipe(
          v.string(),
          v.description('The identifier of the OAuth Connection.'),
        ),
      }),
    )
    .output(OauthConnectionSchema),
  getPendingTransactions: oc
    .route({
      method: 'GET',
      path: '/pending_transactions',
      summary: 'List Pending Transactions',
      successDescription: 'Pending Transaction List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter pending transactions to those belonging to the specified Account.',
            ),
          ),
        ),
        route_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter pending transactions to those belonging to the specified Route.'),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter pending transactions to those caused by the specified source.'),
          ),
        ),
        'status.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending', 'complete'])),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
      }),
    )
    .output(PendingTransactionListSchema),
  getPendingTransactionsPendingTransactionId: oc
    .route({
      method: 'GET',
      path: '/pending_transactions/{pending_transaction_id}',
      summary: 'Retrieve a Pending Transaction',
      successDescription: 'Pending Transaction',
    })
    .input(
      v.object({
        pending_transaction_id: v.pipe(
          v.string(),
          v.description('The identifier of the Pending Transaction.'),
        ),
      }),
    )
    .output(PendingTransactionSchema),
  getRealTimeDecisionsRealTimeDecisionId: oc
    .route({
      method: 'GET',
      path: '/real_time_decisions/{real_time_decision_id}',
      summary: 'Retrieve a Real-Time Decision',
      successDescription: 'Real-Time Decision',
    })
    .input(
      v.object({
        real_time_decision_id: v.pipe(
          v.string(),
          v.description('The identifier of the Real-Time Decision.'),
        ),
      }),
    )
    .output(RealTimeDecisionSchema),
  postRealTimeDecisionsRealTimeDecisionIdAction: oc
    .route({
      method: 'POST',
      path: '/real_time_decisions/{real_time_decision_id}/action',
      summary: 'Action a Real-Time Decision',
      successDescription: 'Real-Time Decision',
    })
    .input(
      v.object({
        real_time_decision_id: v.pipe(
          v.string(),
          v.description('The identifier of the Real-Time Decision.'),
        ),
        card_authorization: v.optional(
          v.pipe(
            v.object({
              decision: v.pipe(
                v.picklist(['approve', 'decline']),
                v.description('Whether the card authorization should be approved or declined.'),
              ),
            }),
            v.description(
              'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
            ),
          ),
        ),
        digital_wallet_authentication: v.optional(
          v.pipe(
            v.object({
              result: v.pipe(
                v.picklist(['success', 'failure']),
                v.description(
                  'Whether your application was able to deliver the one-time passcode.',
                ),
              ),
            }),
            v.description(
              'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
            ),
          ),
        ),
        digital_wallet_token: v.optional(
          v.pipe(
            v.partial(
              v.object({
                approval: v.pipe(
                  v.object({
                    card_profile_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Card Profile to assign to the Digital Wallet token.',
                      ),
                    ),
                    email: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                        v.description(
                          'An email address that can be used to verify the cardholder via one-time passcode.',
                        ),
                      ),
                    ),
                    phone: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                        v.description(
                          'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                        ),
                      ),
                    ),
                  }),
                  v.description(
                    'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
                  ),
                ),
                decline: v.pipe(
                  v.partial(
                    v.object({
                      reason: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                        v.description(
                          'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'If your application declines the provisioning attempt, this contains details about the decline.',
                  ),
                ),
              }),
            ),
            v.description(
              'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
            ),
          ),
        ),
      }),
    )
    .output(RealTimeDecisionSchema),
  getRoutingNumbers: oc
    .route({
      method: 'GET',
      path: '/routing_numbers',
      summary: 'List Routing Numbers',
      description:
        'You can use this API to confirm if a routing number is valid, such as when a user is providing you with bank account details. Since routing numbers uniquely identify a bank, this will always return 0 or 1 entry. In Sandbox, the only valid routing number for this method is 110000000.',
      successDescription: 'Routing Number List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        routing_number: v.pipe(
          v.pipe(v.string(), v.codePoints(9)),
          v.description('Filter financial institutions by routing number.'),
        ),
      }),
    )
    .output(RoutingNumberListSchema),
  postSimulationsAccountStatements: oc
    .route({
      method: 'POST',
      path: '/simulations/account_statements',
      summary: 'Simulate an Account Statement being created',
      description:
        'Simulates an [Account Statement](#account-statements) being created for an account. In production, Account Statements are generated once per month.',
      successDescription: 'Account Statement',
    })
    .input(SimulateAnAccountStatementBeingCreatedParametersSchema)
    .output(AccountStatementSchema),
  postSimulationsAccountTransfersAccountTransferIdComplete: oc
    .route({
      method: 'POST',
      path: '/simulations/account_transfers/{account_transfer_id}/complete',
      summary: 'Complete a Sandbox Account Transfer',
      description:
        'If your account is configured to require approval for each transfer, this endpoint simulates the approval of an [Account Transfer](#account-transfers). You can also approve sandbox Account Transfers in the dashboard. This transfer must first have a `status` of `pending_approval`.',
      successDescription: 'Account Transfer',
    })
    .input(
      v.object({
        account_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Transfer you wish to complete.'),
        ),
      }),
    )
    .output(AccountTransferSchema),
  postSimulationsAchTransfersAchTransferIdReturn: oc
    .route({
      method: 'POST',
      path: '/simulations/ach_transfers/{ach_transfer_id}/return',
      summary: 'Return a Sandbox ACH Transfer',
      description:
        'Simulates the return of an [ACH Transfer](#ach-transfers) by the Federal Reserve due to an error condition. This will also create a Transaction to account for the returned funds. This transfer must first have a `status` of `submitted`.',
      successDescription: 'ACH Transfer',
    })
    .input(
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Transfer you wish to return.'),
        ),
        reason: v.optional(
          v.pipe(
            v.picklist([
              'insufficient_fund',
              'no_account',
              'account_closed',
              'invalid_account_number_structure',
              'account_frozen_entry_returned_per_ofac_instruction',
              'credit_entry_refused_by_receiver',
              'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
              'corporate_customer_advised_not_authorized',
              'payment_stopped',
              'non_transaction_account',
              'uncollected_funds',
              'routing_number_check_digit_error',
              'customer_advised_unauthorized_improper_ineligible_or_incomplete',
              'amount_field_error',
              'authorization_revoked_by_customer',
              'invalid_ach_routing_number',
              'file_record_edit_criteria',
              'enr_invalid_individual_name',
              'returned_per_odfi_request',
              'addenda_error',
              'limited_participation_dfi',
              'incorrectly_coded_outbound_international_payment',
              'other',
            ]),
            v.description(
              'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
            ),
          ),
        ),
      }),
    )
    .output(AchTransferSchema),
  postSimulationsAchTransfersAchTransferIdSubmit: oc
    .route({
      method: 'POST',
      path: '/simulations/ach_transfers/{ach_transfer_id}/submit',
      summary: 'Submit a Sandbox ACH Transfer',
      description:
        'Simulates the submission of an [ACH Transfer](#ach-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_submission`. In production, Increase submits ACH Transfers to the Federal Reserve three times per day on weekdays. Since sandbox ACH Transfers are not submitted to the Federal Reserve, this endpoint allows you to skip that delay and transition the ACH Transfer to a status of `submitted`.',
      successDescription: 'ACH Transfer',
    })
    .input(
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Transfer you wish to submit.'),
        ),
      }),
    )
    .output(AchTransferSchema),
  postSimulationsCardAuthorizations: oc
    .route({
      method: 'POST',
      path: '/simulations/card_authorizations',
      summary: 'Simulate an authorization on a Card',
      description:
        'Simulates a purchase authorization on a [Card](#cards). Depending on the balance available to the card and the `amount` submitted, the authorization activity will result in a [Pending Transaction](#pending-transactions) of type `card_authorization` or a [Declined Transaction](#declined-transactions) of type `card_decline`. You can pass either a Card id or a [Digital Wallet Token](#digital-wallet-tokens) id to simulate the two different ways purchases can be made.',
      successDescription: 'Inbound Card Authorization Simulation Result',
    })
    .input(SimulateAnAuthorizationOnACardParametersSchema)
    .output(InboundCardAuthorizationSimulationResultSchema),
  postSimulationsCardDisputesCardDisputeIdAction: oc
    .route({
      method: 'POST',
      path: '/simulations/card_disputes/{card_dispute_id}/action',
      summary: 'Simulates advancing the state of a card dispute',
      description:
        'After a [Card Dispute](#card-disputes) is created in production, the dispute will be reviewed. Since no review happens in sandbox, this endpoint simulates moving a Card Dispute into a rejected or accepted state. A Card Dispute can only be actioned one time and must have a status of `pending_reviewing`.',
      successDescription: 'Card Dispute',
    })
    .input(
      v.object({
        card_dispute_id: v.pipe(v.string(), v.description('The dispute you would like to action.')),
        explanation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('Why the dispute was rejected. Not required for accepting disputes.'),
          ),
        ),
        status: v.pipe(
          v.picklist(['accepted', 'rejected']),
          v.description('The status to move the dispute to.'),
        ),
      }),
    )
    .output(CardDisputeSchema),
  postSimulationsCardRefunds: oc
    .route({
      method: 'POST',
      path: '/simulations/card_refunds',
      summary: 'Simulate a refund on a card',
      description:
        'Simulates refunding a card transaction. The full value of the original sandbox transaction is refunded.',
      successDescription: 'Transaction',
    })
    .input(SimulateARefundOnACardParametersSchema)
    .output(TransactionSchema),
  postSimulationsCardSettlements: oc
    .route({
      method: 'POST',
      path: '/simulations/card_settlements',
      summary: 'Simulate settling a card authorization',
      description:
        'Simulates the settlement of an authorization by a card acquirer. After a card authorization is created, the merchant will eventually send a settlement. This simulates that event, which may occur many days after the purchase in production. The amount settled can be different from the amount originally authorized, for example, when adding a tip to a restaurant bill.',
      successDescription: 'Transaction',
    })
    .input(SimulateSettlingACardAuthorizationParametersSchema)
    .output(TransactionSchema),
  postSimulationsCheckDepositsCheckDepositIdReject: oc
    .route({
      method: 'POST',
      path: '/simulations/check_deposits/{check_deposit_id}/reject',
      summary: 'Reject a Sandbox Check Deposit',
      description:
        'Simulates the rejection of a [Check Deposit](#check-deposits) by Increase due to factors like poor image quality. This Check Deposit must first have a `status` of `pending`.',
      successDescription: 'Check Deposit',
    })
    .input(
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to reject.'),
        ),
      }),
    )
    .output(CheckDepositSchema),
  postSimulationsCheckDepositsCheckDepositIdReturn: oc
    .route({
      method: 'POST',
      path: '/simulations/check_deposits/{check_deposit_id}/return',
      summary: 'Return a Sandbox Check Deposit',
      description:
        'Simulates the return of a [Check Deposit](#check-deposits). This Check Deposit must first have a `status` of `submitted`.',
      successDescription: 'Check Deposit',
    })
    .input(
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to return.'),
        ),
      }),
    )
    .output(CheckDepositSchema),
  postSimulationsCheckDepositsCheckDepositIdSubmit: oc
    .route({
      method: 'POST',
      path: '/simulations/check_deposits/{check_deposit_id}/submit',
      summary: 'Submit a Sandbox Check Deposit',
      description:
        'Simulates the submission of a [Check Deposit](#check-deposits) to the Federal Reserve. This Check Deposit must first have a `status` of `pending`.',
      successDescription: 'Check Deposit',
    })
    .input(
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to submit.'),
        ),
      }),
    )
    .output(CheckDepositSchema),
  postSimulationsCheckTransfersCheckTransferIdDeposit: oc
    .route({
      method: 'POST',
      path: '/simulations/check_transfers/{check_transfer_id}/deposit',
      summary: 'Deposit a Sandbox Check Transfer',
      description:
        'Simulates a [Check Transfer](#check-transfers) being deposited at a bank. This transfer must first have a `status` of `mailed`.',
      successDescription: 'Check Transfer',
    })
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer you wish to mark deposited.'),
        ),
      }),
    )
    .output(CheckTransferSchema),
  postSimulationsCheckTransfersCheckTransferIdMail: oc
    .route({
      method: 'POST',
      path: '/simulations/check_transfers/{check_transfer_id}/mail',
      summary: 'Mail a Sandbox Check Transfer',
      description:
        'Simulates the mailing of a [Check Transfer](#check-transfers), which happens once per weekday in production but can be sped up in sandbox. This transfer must first have a `status` of `pending_approval` or `pending_submission`.',
      successDescription: 'Check Transfer',
    })
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer you wish to mail.'),
        ),
      }),
    )
    .output(CheckTransferSchema),
  postSimulationsDigitalWalletTokenRequests: oc
    .route({
      method: 'POST',
      path: '/simulations/digital_wallet_token_requests',
      summary: 'Simulate digital wallet provisioning for a card',
      description:
        'Simulates a user attempting add a [Card](#cards) to a digital wallet such as Apple Pay.',
      successDescription: 'Inbound Digital Wallet Token Request Simulation Result',
    })
    .input(SimulateDigitalWalletProvisioningForACardParametersSchema)
    .output(InboundDigitalWalletTokenRequestSimulationResultSchema),
  postSimulationsDocuments: oc
    .route({
      method: 'POST',
      path: '/simulations/documents',
      summary: 'Simulate a tax document being created',
      description: 'Simulates an tax document being created for an account.',
      successDescription: 'Document',
    })
    .input(SimulateATaxDocumentBeingCreatedParametersSchema)
    .output(DocumentSchema),
  postSimulationsInboundAchTransfers: oc
    .route({
      method: 'POST',
      path: '/simulations/inbound_ach_transfers',
      summary: 'Simulate an ACH Transfer to your account',
      description:
        'Simulates an inbound ACH transfer to your account. This imitates initiating a transaction to an Increase account from a different financial institution. The transfer may be either a credit or a debit depending on if the `amount` is positive or negative. The result of calling this API will be either a [Transaction](#transactions) or a [Declined Transaction](#declined-transactions) depending on whether or not the transfer is allowed.',
      successDescription: 'Inbound ACH Transfer Simulation Result',
    })
    .input(SimulateAnAchTransferToYourAccountParametersSchema)
    .output(InboundAchTransferSimulationResultSchema),
  postSimulationsInboundRealTimePaymentsTransfers: oc
    .route({
      method: 'POST',
      path: '/simulations/inbound_real_time_payments_transfers',
      summary: 'Simulate a Real Time Payments Transfer to your account',
      description:
        'Simulates an inbound Real Time Payments transfer to your account. Real Time Payments are a beta feature.',
      successDescription: 'Inbound Real Time Payments Transfer Simulation Result',
    })
    .input(SimulateARealTimePaymentsTransferToYourAccountParametersSchema)
    .output(InboundRealTimePaymentsTransferSimulationResultSchema),
  postSimulationsInboundWireDrawdownRequests: oc
    .route({
      method: 'POST',
      path: '/simulations/inbound_wire_drawdown_requests',
      summary: 'Simulate an Inbound Wire Drawdown request being created',
      description:
        'Simulates the receival of an [Inbound Wire Drawdown Request](#inbound-wire-drawdown-requests).',
      successDescription: 'Inbound Wire Drawdown Request',
    })
    .input(SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema)
    .output(InboundWireDrawdownRequestSchema),
  postSimulationsInboundWireTransfers: oc
    .route({
      method: 'POST',
      path: '/simulations/inbound_wire_transfers',
      summary: 'Simulate a Wire Transfer to your account',
      description: 'Simulates an inbound Wire Transfer to your account.',
      successDescription: 'Inbound Wire Transfer Simulation Result',
    })
    .input(SimulateAWireTransferToYourAccountParametersSchema)
    .output(InboundWireTransferSimulationResultSchema),
  postSimulationsWireTransfersWireTransferIdReverse: oc
    .route({
      method: 'POST',
      path: '/simulations/wire_transfers/{wire_transfer_id}/reverse',
      summary: 'Reverse a Sandbox Wire Transfer',
      description:
        "Simulates the reversal of a [Wire Transfer](#wire-transfers) by the Federal Reserve due to error conditions. This will also create a [Transaction](#transaction) to account for the returned funds. This Wire Transfer must first have a `status` of `complete`.'",
      successDescription: 'Wire Transfer',
    })
    .input(
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Transfer you wish to reverse.'),
        ),
      }),
    )
    .output(WireTransferSchema),
  postSimulationsWireTransfersWireTransferIdSubmit: oc
    .route({
      method: 'POST',
      path: '/simulations/wire_transfers/{wire_transfer_id}/submit',
      summary: 'Submit a Sandbox Wire Transfer',
      description:
        'Simulates the submission of a [Wire Transfer](#wire-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_creating`.',
      successDescription: 'Wire Transfer',
    })
    .input(
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Transfer you wish to submit.'),
        ),
      }),
    )
    .output(WireTransferSchema),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      summary: 'List Transactions',
      successDescription: 'Transaction List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Transactions for those belonging to the specified Account.'),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'category.in': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'account_transfer_intention',
                  'ach_check_conversion_return',
                  'ach_check_conversion',
                  'ach_transfer_intention',
                  'ach_transfer_rejection',
                  'ach_transfer_return',
                  'card_dispute_acceptance',
                  'card_refund',
                  'card_settlement',
                  'check_deposit_acceptance',
                  'check_deposit_return',
                  'check_transfer_intention',
                  'check_transfer_return',
                  'check_transfer_rejection',
                  'check_transfer_stop_payment_request',
                  'dispute_resolution',
                  'empyreal_cash_deposit',
                  'inbound_ach_transfer',
                  'inbound_ach_transfer_return_intention',
                  'inbound_check',
                  'inbound_international_ach_transfer',
                  'inbound_real_time_payments_transfer_confirmation',
                  'inbound_wire_drawdown_payment_reversal',
                  'inbound_wire_drawdown_payment',
                  'inbound_wire_reversal',
                  'inbound_wire_transfer',
                  'interest_payment',
                  'internal_general_ledger_transaction',
                  'internal_source',
                  'card_route_refund',
                  'card_route_settlement',
                  'real_time_payments_transfer_acknowledgement',
                  'sample_funds',
                  'wire_drawdown_payment_intention',
                  'wire_drawdown_payment_rejection',
                  'wire_transfer_intention',
                  'wire_transfer_rejection',
                  'other',
                ]),
              ),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        ),
        route_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Transactions for those belonging to the specified route.'),
          ),
        ),
      }),
    )
    .output(TransactionListSchema),
  getTransactionsTransactionId: oc
    .route({
      method: 'GET',
      path: '/transactions/{transaction_id}',
      summary: 'Retrieve a Transaction',
      successDescription: 'Transaction',
    })
    .input(
      v.object({
        transaction_id: v.pipe(
          v.string(),
          v.description('The identifier of the Transaction to retrieve.'),
        ),
      }),
    )
    .output(TransactionSchema),
  getWireDrawdownRequests: oc
    .route({
      method: 'GET',
      path: '/wire_drawdown_requests',
      summary: 'List Wire Drawdown Requests',
      successDescription: 'Wire Drawdown Request List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
      }),
    )
    .output(WireDrawdownRequestListSchema),
  postWireDrawdownRequests: oc
    .route({
      method: 'POST',
      path: '/wire_drawdown_requests',
      summary: 'Create a Wire Drawdown Request',
      successDescription: 'Wire Drawdown Request',
    })
    .input(CreateAWireDrawdownRequestParametersSchema)
    .output(WireDrawdownRequestSchema),
  getWireDrawdownRequestsWireDrawdownRequestId: oc
    .route({
      method: 'GET',
      path: '/wire_drawdown_requests/{wire_drawdown_request_id}',
      summary: 'Retrieve a Wire Drawdown Request',
      successDescription: 'Wire Drawdown Request',
    })
    .input(
      v.object({
        wire_drawdown_request_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Drawdown Request to retrieve.'),
        ),
      }),
    )
    .output(WireDrawdownRequestSchema),
  getWireTransfers: oc
    .route({
      method: 'GET',
      path: '/wire_transfers',
      summary: 'List Wire Transfers',
      successDescription: 'Wire Transfer List',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Return the page of entries after this one.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Wire Transfers to those belonging to the specified Account.'),
          ),
        ),
        external_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter Wire Transfers to those made to the specified External Account.'),
          ),
        ),
        'created_at.after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_after': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
        'created_at.on_or_before': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(WireTransferListSchema),
  postWireTransfers: oc
    .route({
      method: 'POST',
      path: '/wire_transfers',
      summary: 'Create a Wire Transfer',
      successDescription: 'Wire Transfer',
    })
    .input(CreateAWireTransferParametersSchema)
    .output(WireTransferSchema),
  getWireTransfersWireTransferId: oc
    .route({
      method: 'GET',
      path: '/wire_transfers/{wire_transfer_id}',
      summary: 'Retrieve a Wire Transfer',
      successDescription: 'Wire Transfer',
    })
    .input(
      v.object({
        wire_transfer_id: v.pipe(v.string(), v.description('The identifier of the Wire Transfer.')),
      }),
    )
    .output(WireTransferSchema),
  postWireTransfersWireTransferIdApprove: oc
    .route({
      method: 'POST',
      path: '/wire_transfers/{wire_transfer_id}/approve',
      summary: 'Approve a Wire Transfer',
      successDescription: 'Wire Transfer',
    })
    .input(
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Transfer to approve.'),
        ),
      }),
    )
    .output(WireTransferSchema),
  postWireTransfersWireTransferIdCancel: oc
    .route({
      method: 'POST',
      path: '/wire_transfers/{wire_transfer_id}/cancel',
      summary: 'Cancel a pending Wire Transfer',
      successDescription: 'Wire Transfer',
    })
    .input(
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the pending Wire Transfer to cancel.'),
        ),
      }),
    )
    .output(WireTransferSchema),
}
