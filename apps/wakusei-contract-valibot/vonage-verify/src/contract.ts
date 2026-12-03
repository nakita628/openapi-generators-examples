import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApiKeySchema,
  ApiSecretSchema,
  CheckErrorResponseSchema,
  CheckResponseSchema,
  ControlErrorResponseSchema,
  ControlResponseSchema,
  NetworkUnblockResponseOkSchema,
  NetworkUnblockSchema,
  RequestErrorResponseSchema,
  RequestResponseSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
} from './components'

export const contract = {
  postCheckFormat: oc
    .route({
      method: 'POST',
      path: '/check/{format}',
      summary: 'Verify Check',
      description:
        'Use Verify check to confirm that the PIN you received from your user matches the one sent by Vonage in your Verify request.\n\n1. Send the verification `code` that your user supplied, with the corresponding `request_id` from the Verify request.\n2. Check the `status` of the response to determine if the code the user supplied matches the one sent by Vonage.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([CheckResponseSchema, CheckErrorResponseSchema])),
  postControlFormat: oc
    .route({
      method: 'POST',
      path: '/control/{format}',
      summary: 'Verify Control',
      description:
        'Control the progress of your Verify requests. To cancel an existing Verify request, or to trigger the next verification event:\n\n\n1. Send a Verify control request with the appropriate command (`cmd`) for what you want to achieve.\n\n2. Check the `status` in the response.\n\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([ControlResponseSchema, ControlErrorResponseSchema])),
  postNetworkUnblock: oc
    .route({
      method: 'POST',
      path: '/network-unblock',
      tags: ['Fraud Management'],
      summary: 'Request a network unblock',
      description:
        'Request to unblock a network that has been blocked due to potential fraud detection\n<div class="Vlt-callout Vlt-callout--critical">\n  <div class="Vlt-callout__content">\n    <h4>Network Unblock is switched off by default.</h4>\n    Please contact Sales to enable the Network Unblock API for your account.\n  </div>\n</div>',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(NetworkUnblockSchema)
    .output(NetworkUnblockResponseOkSchema),
  postPsd2Format: oc
    .route({
      method: 'POST',
      path: '/psd2/{format}',
      summary: 'PSD2 (Payment Services Directive 2) Request',
      description:
        'Use Verify request to generate and send a PIN to your user to authorize a payment:\n1. Create a request to send a verification code to your user.\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n3. Use the `request_id` field in the response for the Verify check.\n(Please note that XML format is not supported for the Payment Services Directive endpoint at this time.)',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([RequestResponseSchema, RequestErrorResponseSchema])),
  getSearchFormat: oc
    .route({
      method: 'GET',
      path: '/search/{format}',
      summary: 'Verify Search',
      description:
        'Use Verify search to check the status of past or current verification requests:\n\n1. Send a Verify search request containing the `request_id`s of the verification requests you are interested in.\n2. Use the `status` of each verification request in the `checks` array of the response object to determine the outcome.\n\n*Note that this endpoint is available by `POST` request as well as `GET`.*',
    })
    .input(
      v.object({
        format: v.picklist(['json', 'xml']),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        request_id: v.string(),
        request_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(v.string(), v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] })),
            ),
            v.maxLength(10),
          ),
        ),
      }),
    )
    .output(v.union([SearchResponseSchema, SearchErrorResponseSchema])),
  postFormat: oc
    .route({
      method: 'POST',
      path: '/{format}',
      tags: ['Requests'],
      summary: 'Request a Verification',
      description:
        'Use Verify request to generate and send a PIN to your user:\n\n1. Create a request to send a verification code to your user.\n\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n\n3. Use the `request_id` field in the response for the Verify check.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([RequestResponseSchema, RequestErrorResponseSchema])),
}
