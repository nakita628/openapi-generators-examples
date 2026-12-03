import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOrUpdateTagsRouter = t.router({
  getActionCreateOrUpdateTags: t.procedure
    .input(
      z.object({
        Tags: z.array(TagSchema),
        Action: z.literal('CreateOrUpdateTags'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOrUpdateTags: t.procedure
    .input(z.object({ Action: z.literal('CreateOrUpdateTags'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
