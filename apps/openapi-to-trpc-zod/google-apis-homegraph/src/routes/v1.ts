import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        agentUserId: z
          .string()
          .meta({ description: 'Required. Third-party user ID.' })
          .exactOptional(),
        inputs: z
          .array(QueryRequestInputSchema)
          .meta({
            description:
              'Required. Inputs containing third-party device IDs for which to get the device states.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Request ID used for debugging.' })
          .exactOptional(),
      }),
    )
    .output(QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesReportStateAndNotification: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        agentUserId: z
          .string()
          .meta({ description: 'Required. Third-party user ID.' })
          .exactOptional(),
        eventId: z
          .string()
          .meta({ description: 'Unique identifier per event (for example, a doorbell press).' })
          .exactOptional(),
        followUpToken: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
        payload: StateAndNotificationPayloadSchema.meta({
          description:
            'Required. State of devices to update and notification metadata for devices.',
        }).exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Request ID used for debugging.' })
          .exactOptional(),
      }),
    )
    .output(ReportStateAndNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesRequestSync: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        agentUserId: z
          .string()
          .meta({ description: 'Required. Third-party user ID.' })
          .exactOptional(),
        async: z
          .boolean()
          .meta({
            description:
              'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
          })
          .exactOptional(),
      }),
    )
    .output(RequestSyncDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevicesSync: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        agentUserId: z
          .string()
          .meta({ description: 'Required. Third-party user ID.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Request ID used for debugging.' })
          .exactOptional(),
      }),
    )
    .output(SyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        agentUserId: z.string(),
        requestId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
