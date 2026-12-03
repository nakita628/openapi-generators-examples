import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessPointNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsRouter = t.router({
  getActionAddTags: t.procedure
    .input(
      v.object({
        LoadBalancerNames: v.array(AccessPointNameSchema),
        Tags: v.pipe(v.array(TagSchema), v.minLength(1)),
        Action: v.literal('AddTags'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTags: t.procedure
    .input(v.object({ Action: v.literal('AddTags'), Version: v.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
