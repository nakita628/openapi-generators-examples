import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptySchema,
  QueryRequestInputSchema,
  QueryResponseSchema,
  ReportStateAndNotificationResponseSchema,
  RequestSyncDevicesResponseSchema,
  StateAndNotificationPayloadSchema,
  SyncResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1DevicesQuery: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
          inputs: v.pipe(
            v.array(QueryRequestInputSchema),
            v.description(
              'Required. Inputs containing third-party device IDs for which to get the device states.',
            ),
          ),
          requestId: v.pipe(v.string(), v.description('Request ID used for debugging.')),
        }),
      ),
    )
    .output(QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesReportStateAndNotification: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
          eventId: v.pipe(
            v.string(),
            v.description('Unique identifier per event (for example, a doorbell press).'),
          ),
          followUpToken: v.pipe(v.string(), v.description('Deprecated.')),
          payload: v.pipe(
            StateAndNotificationPayloadSchema,
            v.description(
              'Required. State of devices to update and notification metadata for devices.',
            ),
          ),
          requestId: v.pipe(v.string(), v.description('Request ID used for debugging.')),
        }),
      ),
    )
    .output(ReportStateAndNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesRequestSync: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
          async: v.pipe(
            v.boolean(),
            v.description(
              'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
            ),
          ),
        }),
      ),
    )
    .output(RequestSyncDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesSync: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
          requestId: v.pipe(v.string(), v.description('Request ID used for debugging.')),
        }),
      ),
    )
    .output(SyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        agentUserId: v.string(),
        requestId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
