import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
        orgID: z.string(),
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
    .input(z.object({ endpointID: z.string() }))
    .output(NotificationEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationEndpointsEndpointID: t.procedure
    .input(z.object({ endpointID: z.string(), body: NotificationEndpointSchema }))
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointID: t.procedure
    .input(z.object({ endpointID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationEndpointsEndpointID: t.procedure
    .input(
      z.object({
        endpointID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
      }),
    )
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationEndpointsEndpointIDLabels: t.procedure
    .input(z.object({ endpointID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationEndpointsEndpointIDLabels: t.procedure
    .input(
      z.object({
        endpointID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointIDLabelsLabelID: t.procedure
    .input(z.object({ endpointID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
