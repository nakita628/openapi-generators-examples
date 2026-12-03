import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteTagsRouter = t.router({
  getActionDeleteTags: t.procedure
    .input(
      z.object({
        Tags: z.array(TagSchema),
        Action: z.literal('DeleteTags'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTags: t.procedure
    .input(z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
