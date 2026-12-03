import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SessionActivityResponseSchema, WebhookActivityResponseSchema } from '../components'

const t = initTRPC.create()

export const activityRouter = t.router({
  getActivitySession: t.procedure
    .input(
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        ipAddress: z.string().exactOptional(),
        username: z.string().exactOptional(),
        path: z.string().exactOptional(),
        type: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-date'] })
          .exactOptional(),
      }),
    )
    .output(SessionActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivityWebhooks: t.procedure
    .input(
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        endpointUrl: z.url().exactOptional(),
        event: z
          .string()
          .meta({ examples: ['resources.upload'] })
          .exactOptional(),
        statusCode: z
          .int()
          .meta({ examples: [200] })
          .exactOptional(),
        resourcePath: z
          .string()
          .meta({ examples: ['/Production'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['exampleuser'] })
          .exactOptional(),
        offset: z.int().min(0).exactOptional(),
        limit: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(WebhookActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
