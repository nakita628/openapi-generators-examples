import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceEventWindowTimeRangeRequestSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateInstanceEventWindowRouter = t.router({
  getActionCreateInstanceEventWindow: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Name: z.string().exactOptional(),
        TimeRange: z.array(InstanceEventWindowTimeRangeRequestSchema).exactOptional(),
        CronExpression: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateInstanceEventWindow: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
