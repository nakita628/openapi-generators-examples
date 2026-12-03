import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  EmptySchema,
  QueryRequestInputSchema,
  QueryResponseSchema,
  ReportStateAndNotificationResponseSchema,
  RequestSyncDevicesResponseSchema,
  StateAndNotificationPayloadSchema,
  SyncResponseSchema,
} from './components'

export const contract = {
  postV1DevicesQuery: oc
    .route({
      method: 'POST',
      path: '/v1/devices:query',
      tags: ['devices'],
      description:
        "Gets the current states in Home Graph for the given set of the third-party user's devices. The third-party user's identity is passed in via the `agent_user_id` (see QueryRequest). This request must be authorized using service account credentials from your Actions console project.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        agentUserId: v.optional(
          v.pipe(v.string(), v.description('Required. Third-party user ID.')),
        ),
        inputs: v.optional(
          v.pipe(
            v.array(QueryRequestInputSchema),
            v.description(
              'Required. Inputs containing third-party device IDs for which to get the device states.',
            ),
          ),
        ),
        requestId: v.optional(v.pipe(v.string(), v.description('Request ID used for debugging.'))),
      }),
    )
    .output(QueryResponseSchema),
  postV1DevicesReportStateAndNotification: oc
    .route({
      method: 'POST',
      path: '/v1/devices:reportStateAndNotification',
      tags: ['devices'],
      description:
        "Reports device state and optionally sends device notifications. Called by your smart home Action when the state of a third-party device changes or you need to send a notification about the device. See [Implement Report State](https://developers.home.google.com/cloud-to-cloud/integration/report-state) for more information. This method updates the device state according to its declared [traits](https://developers.home.google.com/cloud-to-cloud/primer/device-types-and-traits). Publishing a new state value outside of these traits will result in an `INVALID_ARGUMENT` error response. The third-party user's identity is passed in via the `agent_user_id` (see ReportStateAndNotificationRequest). This request must be authorized using service account credentials from your Actions console project.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        agentUserId: v.optional(
          v.pipe(v.string(), v.description('Required. Third-party user ID.')),
        ),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier per event (for example, a doorbell press).'),
          ),
        ),
        followUpToken: v.optional(v.pipe(v.string(), v.description('Deprecated.'))),
        payload: v.optional(StateAndNotificationPayloadSchema),
        requestId: v.optional(v.pipe(v.string(), v.description('Request ID used for debugging.'))),
      }),
    )
    .output(ReportStateAndNotificationResponseSchema),
  postV1DevicesRequestSync: oc
    .route({
      method: 'POST',
      path: '/v1/devices:requestSync',
      tags: ['devices'],
      description:
        "Requests Google to send an `action.devices.SYNC` [intent](https://developers.home.google.com/cloud-to-cloud/intents/sync) to your smart home Action to update device metadata for the given user. The third-party user's identity is passed via the `agent_user_id` (see RequestSyncDevicesRequest). This request must be authorized using service account credentials from your Actions console project.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        agentUserId: v.optional(
          v.pipe(v.string(), v.description('Required. Third-party user ID.')),
        ),
        async: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
            ),
          ),
        ),
      }),
    )
    .output(RequestSyncDevicesResponseSchema),
  postV1DevicesSync: oc
    .route({
      method: 'POST',
      path: '/v1/devices:sync',
      tags: ['devices'],
      description:
        "Gets all the devices associated with the given third-party user. The third-party user's identity is passed in via the `agent_user_id` (see SyncRequest). This request must be authorized using service account credentials from your Actions console project.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        agentUserId: v.optional(
          v.pipe(v.string(), v.description('Required. Third-party user ID.')),
        ),
        requestId: v.optional(v.pipe(v.string(), v.description('Request ID used for debugging.'))),
      }),
    )
    .output(SyncResponseSchema),
  deleteV1AgentUserId: oc
    .route({
      method: 'DELETE',
      path: '/v1/{agentUserId}',
      tags: ['agentUsers'],
      description:
        "Unlinks the given third-party user from your smart home Action. All data related to this user will be deleted. For more details on how users link their accounts, see [fulfillment and authentication](https://developers.home.google.com/cloud-to-cloud/primer/fulfillment). The third-party user's identity is passed in via the `agent_user_id` (see DeleteAgentUserRequest). This request must be authorized using service account credentials from your Actions console project.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        agentUserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
}
