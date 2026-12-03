import { oc } from '@orpc/contract'
import {
  ModifyRequestSchema,
  ModifyResponseSchema,
  PayoutRequestSchema,
  PayoutResponseSchema,
  StoreDetailAndSubmitRequestSchema,
  StoreDetailAndSubmitResponseSchema,
  StoreDetailRequestSchema,
  StoreDetailResponseSchema,
  SubmitRequestSchema,
  SubmitResponseSchema,
} from './components'

export const contract = {
  postConfirmThirdParty: oc
    .route({
      method: 'POST',
      path: '/confirmThirdParty',
      tags: ['Reviewing'],
      summary: 'Confirm a payout',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfers API](https://docs.adyen.com/api-explorer/transfers/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nConfirms a previously submitted payout.\n\nTo cancel a payout, use the `/declineThirdParty` endpoint.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(ModifyRequestSchema)
    .output(ModifyResponseSchema),
  postDeclineThirdParty: oc
    .route({
      method: 'POST',
      path: '/declineThirdParty',
      tags: ['Reviewing'],
      summary: 'Cancel a payout',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfers API](https://docs.adyen.com/api-explorer/transfers/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nCancels a previously submitted payout.\n\nTo confirm and send a payout, use the `/confirmThirdParty` endpoint.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(ModifyRequestSchema)
    .output(ModifyResponseSchema),
  postPayout: oc
    .route({
      method: 'POST',
      path: '/payout',
      tags: ['Instant payouts'],
      summary: 'Make an instant card payout',
      description:
        "> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the POST [/transfers](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) endpoint instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nWith this call, you can pay out to your customers, and funds will be made available within 30 minutes on the cardholder's bank account (this is dependent on whether the issuer supports this functionality). Instant card payouts are only supported for Visa and Mastercard cards.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PayoutRequestSchema)
    .output(PayoutResponseSchema),
  postStoreDetail: oc
    .route({
      method: 'POST',
      path: '/storeDetail',
      tags: ['Initialization'],
      summary: 'Store payout details',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfers API](https://docs.adyen.com/api-explorer/transfers/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nStores payment details under the `PAYOUT` recurring contract. These payment details can be used later to submit a payout via the `/submitThirdParty` call.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoreDetailRequestSchema)
    .output(StoreDetailResponseSchema),
  postStoreDetailAndSubmitThirdParty: oc
    .route({
      method: 'POST',
      path: '/storeDetailAndSubmitThirdParty',
      tags: ['Initialization'],
      summary: 'Store details and submit a payout',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the POST [/transfers](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) endpoint instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nSubmits a payout and stores its details for subsequent payouts.\n\nThe submitted payout must be confirmed or declined either by a reviewer or via `/confirmThirdParty` or `/declineThirdParty` calls.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(StoreDetailAndSubmitRequestSchema)
    .output(StoreDetailAndSubmitResponseSchema),
  postSubmitThirdParty: oc
    .route({
      method: 'POST',
      path: '/submitThirdParty',
      tags: ['Initialization'],
      summary: 'Submit a payout',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the POST [/transfers](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) endpoint instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nSubmits a payout using the previously stored payment details. To store payment details, use the `/storeDetail` API call.\n\nThe submitted payout must be confirmed or declined either by a reviewer or via `/confirmThirdParty` or `/declineThirdParty` calls.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(SubmitRequestSchema)
    .output(SubmitResponseSchema),
}
