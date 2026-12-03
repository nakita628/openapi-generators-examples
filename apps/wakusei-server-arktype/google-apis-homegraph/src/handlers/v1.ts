import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  QueryRequestInputSchema,
  QueryResponseSchema,
  ReportStateAndNotificationResponseSchema,
  RequestSyncDevicesResponseSchema,
  StateAndNotificationPayloadSchema,
  SyncResponseSchema,
} from '../components'

export const postV1DevicesQuery = os
  .route({
    method: 'POST',
    path: '/v1/devices:query',
    tags: ['devices'],
    description:
      "Gets the current states in Home Graph for the given set of the third-party user's devices. The third-party user's identity is passed in via the `agent_user_id` (see QueryRequest). This request must be authorized using service account credentials from your Actions console project.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'agentUserId?': type('string').describe('Required. Third-party user ID.'),
      'inputs?': type(QueryRequestInputSchema)
        .array()
        .describe(
          'Required. Inputs containing third-party device IDs for which to get the device states.',
        ),
      'requestId?': type('string').describe('Request ID used for debugging.'),
    }),
  )
  .output(QueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DevicesReportStateAndNotification = os
  .route({
    method: 'POST',
    path: '/v1/devices:reportStateAndNotification',
    tags: ['devices'],
    description:
      "Reports device state and optionally sends device notifications. Called by your smart home Action when the state of a third-party device changes or you need to send a notification about the device. See [Implement Report State](https://developers.home.google.com/cloud-to-cloud/integration/report-state) for more information. This method updates the device state according to its declared [traits](https://developers.home.google.com/cloud-to-cloud/primer/device-types-and-traits). Publishing a new state value outside of these traits will result in an `INVALID_ARGUMENT` error response. The third-party user's identity is passed in via the `agent_user_id` (see ReportStateAndNotificationRequest). This request must be authorized using service account credentials from your Actions console project.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'agentUserId?': type('string').describe('Required. Third-party user ID.'),
      'eventId?': type('string').describe(
        'Unique identifier per event (for example, a doorbell press).',
      ),
      'followUpToken?': type('string').describe('Deprecated.'),
      'payload?': StateAndNotificationPayloadSchema,
      'requestId?': type('string').describe('Request ID used for debugging.'),
    }),
  )
  .output(ReportStateAndNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DevicesRequestSync = os
  .route({
    method: 'POST',
    path: '/v1/devices:requestSync',
    tags: ['devices'],
    description:
      "Requests Google to send an `action.devices.SYNC` [intent](https://developers.home.google.com/cloud-to-cloud/intents/sync) to your smart home Action to update device metadata for the given user. The third-party user's identity is passed via the `agent_user_id` (see RequestSyncDevicesRequest). This request must be authorized using service account credentials from your Actions console project.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'agentUserId?': type('string').describe('Required. Third-party user ID.'),
      'async?': type('boolean').describe(
        'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
      ),
    }),
  )
  .output(RequestSyncDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DevicesSync = os
  .route({
    method: 'POST',
    path: '/v1/devices:sync',
    tags: ['devices'],
    description:
      "Gets all the devices associated with the given third-party user. The third-party user's identity is passed in via the `agent_user_id` (see SyncRequest). This request must be authorized using service account credentials from your Actions console project.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'agentUserId?': type('string').describe('Required. Third-party user ID.'),
      'requestId?': type('string').describe('Request ID used for debugging.'),
    }),
  )
  .output(SyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AgentUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/{agentUserId}',
    tags: ['agentUsers'],
    description:
      "Unlinks the given third-party user from your smart home Action. All data related to this user will be deleted. For more details on how users link their accounts, see [fulfillment and authentication](https://developers.home.google.com/cloud-to-cloud/primer/fulfillment). The third-party user's identity is passed in via the `agent_user_id` (see DeleteAgentUserRequest). This request must be authorized using service account credentials from your Actions console project.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      agentUserId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
