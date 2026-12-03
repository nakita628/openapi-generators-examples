import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOrUpdateTagsRouter = t.router({
  getActionCreateOrUpdateTags: t.procedure
    .input(
      v.object({
        Tags: v.array(TagSchema),
        Action: v.literal('CreateOrUpdateTags'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOrUpdateTags: t.procedure
    .input(v.object({ Action: v.literal('CreateOrUpdateTags'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
