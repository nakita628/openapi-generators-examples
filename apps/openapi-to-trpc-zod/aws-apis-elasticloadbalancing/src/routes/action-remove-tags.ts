import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      z.object({
        LoadBalancerNames: z.array(AccessPointNameSchema),
        Tags: z.array(TagKeyOnlySchema).min(1),
        Action: z.literal('RemoveTags'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTags: t.procedure
    .input(z.object({ Action: z.literal('RemoveTags'), Version: z.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
