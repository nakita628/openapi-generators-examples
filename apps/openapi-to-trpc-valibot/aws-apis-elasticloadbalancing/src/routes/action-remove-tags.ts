import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      v.object({
        LoadBalancerNames: v.array(AccessPointNameSchema),
        Tags: v.pipe(v.array(TagKeyOnlySchema), v.minLength(1)),
        Action: v.literal('RemoveTags'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTags: t.procedure
    .input(v.object({ Action: v.literal('RemoveTags'), Version: v.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
