import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsageSchema } from '../components'

const t = initTRPC.create()

export const issuesRouter = t.router({
  getIssues: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIssues: t.procedure
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
