import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionTagResourceRouter = t.router({
  getActionTagResource: t.procedure
    .input(
      z.object({
        ResourceARN: z.string().min(1).max(1024),
        Tags: z.array(TagSchema),
        Action: z.literal('TagResource'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTagResource: t.procedure
    .input(z.object({ Action: z.literal('TagResource'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
