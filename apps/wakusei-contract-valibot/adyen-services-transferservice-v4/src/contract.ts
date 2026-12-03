import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AmountSchema,
  ApproveTransfersRequestSchema,
  CancelTransfersRequestSchema,
  CapitalGrantInfoSchema,
  CapitalGrantSchema,
  CapitalGrantsSchema,
  CashOutInfoSchema,
  CashOutSchema,
  FindTransfersResponseSchema,
  ReturnTransferResponseSchema,
  TransactionSchema,
  TransactionSearchResponseSchema,
  TransferDataSchema,
  TransferInfoSchema,
  TransferSchema,
} from './components'

export const contract = {
  getGrants: oc
    .route({
      method: 'GET',
      path: '/grants',
      tags: ['Capital'],
      summary: 'Get a capital account',
      description: 'Returns a list of grants with status and outstanding balances.',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ counterpartyAccountHolderId: v.optional(v.string()) }))
    .output(CapitalGrantsSchema),
  postGrants: oc
    .route({
      method: 'POST',
      path: '/grants',
      tags: ['Capital'],
      summary: 'Request a grant payout',
      description: 'Requests the payout of the selected grant offer.',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CapitalGrantInfoSchema)
    .output(CapitalGrantSchema),
  getGrantsId: oc
    .route({
      method: 'GET',
      path: '/grants/{id}',
      tags: ['Capital'],
      summary: 'Get grant reference details',
      description: 'Returns the details of a capital account specified in the path.',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(CapitalGrantSchema),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Get all transactions',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns all the transactions related to a balance account, account holder, or balance platform.\n\nWhen making this request, you must include at least one of the following:\n- `balanceAccountId`\n- `accountHolderId`\n- `balancePlatform`.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next and previous pages when applicable. You can use the links to page through the results.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        balancePlatform: v.optional(v.string()),
        paymentInstrumentId: v.optional(v.string()),
        accountHolderId: v.optional(v.string()),
        balanceAccountId: v.optional(v.string()),
        cursor: v.optional(v.string()),
        createdSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        createdUntil: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(TransactionSearchResponseSchema),
  getTransactionsId: oc
    .route({
      method: 'GET',
      path: '/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Get a transaction',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns a transaction.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(TransactionSchema),
  getTransfers: oc
    .route({
      method: 'GET',
      path: '/transfers',
      tags: ['Transfers'],
      summary: 'Get all transfers',
      description:
        'Returns all the transfers related to a balance account, account holder, or balance platform.\n\nWhen making this request, you must include at least one of the following:\n- `balanceAccountId`\n- `accountHolderId`\n- `balancePlatform`.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next and previous pages when applicable. You can use the links to page through the results.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        balancePlatform: v.optional(v.string()),
        accountHolderId: v.optional(v.string()),
        balanceAccountId: v.optional(v.string()),
        paymentInstrumentId: v.optional(v.string()),
        reference: v.optional(v.string()),
        category: v.optional(
          v.picklist([
            'bank',
            'card',
            'grants',
            'interest',
            'internal',
            'issuedCard',
            'migration',
            'platformPayment',
            'topUp',
            'upgrade',
          ]),
        ),
        createdSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        createdUntil: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(FindTransfersResponseSchema),
  postTransfers: oc
    .route({
      method: 'POST',
      path: '/transfers',
      tags: ['Transfers'],
      summary: 'Transfer funds',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nStarts a request to transfer funds to:\n- [Balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts)\n- [Transfer instruments](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments)\n- [Third-party bank accounts](https://docs.adyen.com/payouts/payout-service/pay-out-to-bank-accounts)\n- [Third-party cards](https://docs.adyen.com/payouts/payout-service/pay-out-to-cards)\n\nAdyen sends the outcome of the transfer request through webhooks.\n\nTo use this endpoint:\n- Your API credential must have the **TransferService Webservice Initiate** [role](https://docs.adyen.com/platforms/manage-access/webservice-roles/?tab=transfers_3).\n- The account holder must have the required [capabilities](https://docs.adyen.com/platforms/verification-overview/capabilities).\n\nReach out to your Adyen contact to set up these permissions.',
      successDescription:
        'OK - The request has been accepted for processing, but has not been completed.',
    })
    .input(TransferInfoSchema)
    .output(TransferSchema),
  postTransfersApprove: oc
    .route({
      method: 'POST',
      path: '/transfers/approve',
      tags: ['Transfers'],
      summary: 'Approve initiated transfers',
      description:
        'Initiates the approval of a list of transfers that triggered an additional [review](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers#request-review). Adyen sends the outcome of the approval request through webhooks.\n\nTo use this endpoint:\n- Your API credential must have the **TransferService Approve** [role](https://docs.adyen.com/platforms/manage-access/webservice-roles/?tab=transfers_3).\n- The account holder must have the required [capabilities](https://docs.adyen.com/platforms/verification-overview/capabilities).\n\nReach out to your Adyen contact to set up these permissions.',
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(ApproveTransfersRequestSchema),
  postTransfersCancel: oc
    .route({
      method: 'POST',
      path: '/transfers/cancel',
      tags: ['Transfers'],
      summary: 'Cancel initiated transfers',
      description:
        'Initiates the cancellation of a list of transfers that triggered an additional [review](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers#request-review). Adyen sends the outcome of the cancel request through webhooks.\n\nTo use this endpoint:\n- Your API credential must have the **TransferService Approve** [role](https://docs.adyen.com/platforms/manage-access/webservice-roles/?tab=transfers_3).\n- The account holder must have the required [capabilities](https://docs.adyen.com/platforms/verification-overview/capabilities).\n\nReach out to your Adyen contact to set up these permissions.',
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(CancelTransfersRequestSchema),
  getTransfersId: oc
    .route({
      method: 'GET',
      path: '/transfers/{id}',
      tags: ['Transfers'],
      summary: 'Get a transfer',
      description: 'Returns the details of a specified transfer.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(TransferDataSchema),
  postTransfersTransferIdReturns: oc
    .route({
      method: 'POST',
      path: '/transfers/{transferId}/returns',
      tags: ['Transfers'],
      summary: 'Return a transfer',
      description:
        'Initiates the return of previously transferred funds without creating a new `transferId`.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        transferId: v.string(),
        amount: AmountSchema,
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description(
              'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
            ),
          ),
        ),
      }),
    )
    .output(ReturnTransferResponseSchema),
  postCashouts: oc
    .route({
      method: 'POST',
      path: '/cashouts',
      tags: ['CashOut'],
      summary: 'Initiate a cashout',
      description:
        'Initiates a [cashout](https://docs.adyen.com/platforms/cash-out-instantly) request.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(CashOutInfoSchema)
    .output(CashOutSchema),
}
