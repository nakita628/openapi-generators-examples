import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessPointNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsRouter = t.router({
  getActionAddTags: t.procedure
    .input(
      z.object({
        LoadBalancerNames: z.array(AccessPointNameSchema),
        Tags: z.array(TagSchema).min(1),
        Action: z.literal('AddTags'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTags: t.procedure
    .input(z.object({ Action: z.literal('AddTags'), Version: z.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
