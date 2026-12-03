import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceArnSchema, TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      z.object({
        ResourceArns: z.array(ResourceArnSchema),
        TagKeys: z.array(TagKeySchema),
        Action: z.literal('RemoveTags'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTags: t.procedure
    .input(z.object({ Action: z.literal('RemoveTags'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
