import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceArnSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsRouter = t.router({
  getActionAddTags: t.procedure
    .input(
      v.object({
        ResourceArns: v.array(ResourceArnSchema),
        Tags: v.pipe(v.array(TagSchema), v.minLength(1)),
        Action: v.literal('AddTags'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTags: t.procedure
    .input(v.object({ Action: v.literal('AddTags'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
