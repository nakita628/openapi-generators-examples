import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationEndpointSchema,
  NotificationEndpointsSchema,
  PostNotificationEndpointSchema,
} from '../components'

const t = initTRPC.create()

export const notificationEndpointsRouter = t.router({
  getNotificationEndpoints: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        orgID: v.string(),
      }),
    )
    .output(NotificationEndpointsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationEndpoints: t.procedure
    .input(PostNotificationEndpointSchema)
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationEndpointsEndpointID: t.procedure
    .input(v.object({ endpointID: v.string() }))
    .output(NotificationEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationEndpointsEndpointID: t.procedure
    .input(v.object({ endpointID: v.string(), body: NotificationEndpointSchema }))
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointID: t.procedure
    .input(v.object({ endpointID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationEndpointsEndpointID: t.procedure
    .input(
      v.object({
        endpointID: v.string(),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
      }),
    )
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationEndpointsEndpointIDLabels: t.procedure
    .input(v.object({ endpointID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationEndpointsEndpointIDLabels: t.procedure
    .input(
      v.object({
        endpointID: v.string(),
        labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointIDLabelsLabelID: t.procedure
    .input(v.object({ endpointID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
