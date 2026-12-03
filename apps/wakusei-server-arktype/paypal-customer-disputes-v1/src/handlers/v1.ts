import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressPortableSchema,
  BuyerEscalationReasonSchema,
  DisputeSchema,
  DisputeSearchSchema,
  EscalateResponseSchema,
  MoneySchema,
  OfferTypeSchema,
  SubsequentActionSchema,
} from '../components'

export const getV1CustomerDisputes = os
  .route({
    method: 'GET',
    path: '/v1/customer/disputes',
    tags: ['disputes'],
    summary: 'List disputes',
    description:
      'Lists disputes with a summary set of details, which shows the <code>dispute_id</code>, <code>reason</code>, <code>status</code>, <code>dispute_state</code>, <code>dispute_life_cycle_stage</code>, <code>dispute_channel</code>, <code>dispute_amount</code>, <code>create_time</code> and <code>update_time</code> fields.<br/><br/>To filter the disputes in the response, specify one or more optional query parameters. To limit the number of disputes in the response, specify the <code>page_size</code> query parameter.<br/><br/>To list multiple disputes, set these query parameters in the request:<ul><li><code>page_size=2</code></li><li><code>start_time</code> instead of <code>disputed_transaction_id</code></li></ul><br/>If the response contains more than two disputes, it lists two disputes and includes a HATEOAS link to the next page of results.',
    successDescription:
      'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that lists disputes with a full or summary set of details. Default is a summary set of details, which shows the <code>dispute_id</code>, <code>reason</code>, <code>status</code>, <code>dispute_amount</code>, <code>create_time</code>, and <code>update_time</code> fields for each dispute.',
  })
  .input(
    type({
      'start_time?': type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'disputed_transaction_id?': type('string')
        .and(/^[0-9A-Z_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next_page_token?': type('string')
        .and(/^[A-Za-z0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'dispute_state?': type('string')
        .and(/^[0-9A-Z_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'update_time_before?': type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'update_time_after?': type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DisputeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerDisputesId = os
  .route({
    method: 'GET',
    path: '/v1/customer/disputes/{id}',
    tags: ['disputes'],
    summary: 'Show dispute details',
    description:
      "Shows details for a dispute, by ID.<blockquote><strong>Note:</strong> The fields that appear in the response depend on the access. For example, if the merchant requests shows dispute details, the customer's email ID does not appear.</blockquote>",
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows dispute details.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1CustomerDisputesId = os
  .route({
    method: 'PATCH',
    path: '/v1/customer/disputes/{id}',
    tags: ['disputes'],
    summary: 'Partially update dispute',
    description:
      'Partially updates a dispute, by ID. Seller can update the `communication_detail` value or The partner can add the `partner action` information.',
    successStatus: 202,
    successDescription:
      'A successfully accepted request returns the HTTP `202 Accepted` status code and a JSON response body that includes a [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) to the ID of the request. The Clients can choose webhook option as well to receive dispute update notification.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdProvideEvidence = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/provide-evidence',
    tags: ['disputes-actions'],
    summary: 'Provide evidence',
    description:
      'Provides evidence for a dispute, by ID. A merchant can provide evidence for disputes with the <code>WAITING_FOR_SELLER_RESPONSE</code> status while customers can provide evidence for disputes with the <code>WAITING_FOR_BUYER_RESPONSE</code> status. Evidence can be a proof of delivery or proof of refund document or notes, which can include logs. A proof of delivery document includes a tracking number while a proof of refund document includes a refund ID. For other evidence type, notes and documents can be given. Evidences requested from you can be found by checking the type of evidence for the corresponding source under the evidence section of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response. The source will be <code>REQUESTED_FROM_SELLER</code> for evidences requested from the merchant while it will be <code>REQUESTED_FROM_BUYER</code> for evidences requested from the customer. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.<br/>To make this request, specify the evidence in the JSON request body and use the <code>provide-evidence</code> link in the <a href="/docs/api/reference/api-responses/#hateoas-links/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response. In case the link is not present in the response, you can\'t provide evidence for the dispute. For information about dispute reasons, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdAppeal = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/appeal',
    tags: ['disputes-actions'],
    summary: 'Appeal dispute',
    description:
      'Appeals a dispute, by ID. To appeal a dispute, use the <code>appeal</code> link in the <a href="/docs/api/reference/api-responses/#hateoas-links/">HATEOAS links</a> from the show dispute details response. If this link does not appear, you cannot appeal the dispute. Submit new evidence as a document or notes in the JSON request body. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.<br/>To make this request, specify the dispute ID in the URI and specify the evidence in the JSON request body. For information about dispute reasons, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdAcceptClaim = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/accept-claim',
    tags: ['disputes-actions'],
    summary: 'Accept claim',
    description:
      'Accepts liability for a claim, by ID. When you accept liability for a claim, the dispute closes in the customer’s favor and PayPal automatically refunds money to the customer from the merchant\'s account. Allowed accept_claim_type values for the request is available in dispute details <a href="/docs/api/customer-disputes/v1/#definition-allowed_response_options">allowed response options</a> object.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdAdjudicate = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/adjudicate',
    tags: ['disputes-actions'],
    summary: 'Settle dispute',
    description:
      '<blockquote><strong>Important:</strong> This method is for sandbox use only.</blockquote> Settles a dispute in either the customer\'s or merchant\'s favor. Merchants can make this call in the sandbox to complete end-to-end dispute resolution testing, which mimics the dispute resolution that PayPal agents normally complete. To make this call, the dispute <code>status</code> must be <code>UNDER_REVIEW</code> and <code>adjudicate</code> link  should be available in the <a href="/docs/api/customer-disputes/v1/#disputes_get!c=200&path=links&t=response/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      adjudication_outcome: type("'BUYER_FAVOR' | 'SELLER_FAVOR'").describe(
        'The outcome of the adjudication.',
      ),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdRequireEvidence = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/require-evidence',
    tags: ['disputes-actions'],
    summary: 'Update dispute status',
    description:
      '<blockquote><strong>Important:</strong> This method is for sandbox use only.</blockquote> Updates the status of a dispute, by ID, from <code>UNDER_REVIEW</code> to either:<ul><li><code>WAITING_FOR_BUYER_RESPONSE</code></li><li><code>WAITING_FOR_SELLER_RESPONSE</code></li></ul>This status change enables either the customer or merchant to submit evidence for the dispute. To make this call, the dispute <code>status</code> must be <code>UNDER_REVIEW</code> and <code>require-evidence</code> link  should be available in the <a href="/docs/api/customer-disputes/v1/#disputes_get!c=200&path=links&t=response/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response. Specify an <code>action</code> value in the JSON request body to indicate whether the status change enables the customer or merchant to submit evidence:<table><thead><tr align="left"><th>If <code>action</code> is</th><th>The <code>status</code> updates to</th></tr></thead><tbody><tr><td><code>BUYER_EVIDENCE</code></td><td> <code>WAITING_FOR_BUYER_RESPONSE</code></td></tr><tr><td><code>SELLER_EVIDENCE</code></td><td> <code>WAITING_FOR_SELLER_RESPONSE</code></td></tr></tbody></table>.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      action: type("'BUYER_EVIDENCE' | 'SELLER_EVIDENCE'").describe(
        'The action. Indicates whether the state change enables the customer or merchant to submit evidence.',
      ),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdEscalate = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/escalate',
    tags: ['disputes-actions'],
    summary: 'Escalate dispute to claim',
    description:
      'Escalates the dispute, by ID, to a PayPal claim. To make this call, the stage in the dispute lifecycle must be `INQUIRY`.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'note?': type('string')
        .and(/^(.|\r?\n)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The notes about the escalation of the dispute to a claim.'),
      'buyer_escalation_reason?': BuyerEscalationReasonSchema,
    }),
  )
  .output(EscalateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdSendMessage = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/send-message',
    tags: ['disputes-actions'],
    summary: 'Send message about dispute to other party',
    description:
      'Sends a message about a dispute, by ID, to the other party in the dispute. Merchants and customers can only send messages if the `dispute_life_cycle_stage` value is `INQUIRY`. For constraints and rules regarding documents that can be attached as part of the message, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>. To send a message, use the <code>send-message</code> link in the <a href="/docs/api/reference/api-responses/#hateoas-links/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response and specify the message in the JSON request body. In case the link is not present in the response you can\'t send a message on the dispute.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdMakeOffer = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/make-offer',
    tags: ['disputes-actions'],
    summary: 'Make offer to resolve dispute',
    description:
      'Makes an offer to the other party to resolve a dispute, by ID. To make this call, the stage in the dispute lifecycle must be `INQUIRY`. If the customer accepts the offer, PayPal automatically makes a refund. Allowed offer_type values for the request is available in dispute details <a href="/docs/api/customer-disputes/v1/#definition-allowed_response_options">allowed response options</a> object.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      note: type('string')
        .and(/^(.|\r?\n)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe("The merchant's notes about the offer."),
      'offer_amount?': MoneySchema,
      'return_shipping_address?': AddressPortableSchema,
      'invoice_id?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe(
          "The merchant-provided ID of the invoice for the refund. This optional value maps the refund to an invoice ID in the merchant's system.",
        ),
      offer_type: OfferTypeSchema,
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdAcceptOffer = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/accept-offer',
    tags: ['disputes-actions'],
    summary: 'Accept offer to resolve dispute',
    description:
      'The customer accepts the offer from merchant to resolve a dispute, by ID. PayPal automatically refunds the amount proposed by merchant to the customer.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'note?': type('string')
        .and(/^(.|\r?\n)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          'The customer notes about accepting of offer. PayPal can but the merchant cannot view these notes.',
        ),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdDenyOffer = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/deny-offer',
    tags: ['disputes-actions'],
    summary: 'Deny offer to resolve dispute',
    description: 'Denies an offer that the merchant proposes for a dispute, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      note: type('string')
        .and(/^(.|\r?\n)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          'The customer notes about the denial of offer. PayPal can but the merchant cannot view these notes.',
        ),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdAcknowledgeReturnItem = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/acknowledge-return-item',
    tags: ['disputes-actions'],
    summary: 'Acknowledge returned item',
    description:
      'Acknowledges that the customer returned an item for a dispute, by ID. A merchant can make this request for disputes with the `MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED` reason. Allowed acknowledgement_type values for the request is available in dispute details <a href="/docs/api/customer-disputes/v1/#definition-allowed_response_options">allowed response options</a> object. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerDisputesIdProvideSupportingInfo = os
  .route({
    method: 'POST',
    path: '/v1/customer/disputes/{id}/provide-supporting-info',
    tags: ['disputes-actions'],
    summary: 'Provide supporting information for dispute',
    description:
      'Provides supporting information for a dispute, by ID. A merchant or buyer can make this request for disputes if they find the `provide-supporting-info` link in the HATEOAS links in the list disputes response. The party can provide the supporting information to PayPal to defend themselves only when the `dispute_life_cycle_stage` is `CHARGEBACK`, `PRE_ARBITRATION`, or `ARBITRATION`. They can provide a note that describes their part with details or upload any supporting documents to support their side. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.<br/>To make this request, specify the dispute ID in the URI and specify the notes in the JSON request body. This method differs from the provide evidence method which supports only multipart request, where PayPal asks the concerned party for evidence.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(SubsequentActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
