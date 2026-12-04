import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema, EventRuleMinimalSchema, EventRuleSchema } from '../components'

const t = initTRPC.create()

export const eventrulesRouter = t.router({
  getEventrules: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(EventRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventrules: t.procedure
    .input(z.object({ confidential_data: z.int().exactOptional(), body: EventRuleMinimalSchema }))
    .output(EventRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventrulesName: t.procedure
    .input(z.object({ name: z.string(), confidential_data: z.int().exactOptional() }))
    .output(EventRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventrulesName: t.procedure
    .input(z.object({ name: z.string(), body: EventRuleMinimalSchema }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventrulesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventrulesRunName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
