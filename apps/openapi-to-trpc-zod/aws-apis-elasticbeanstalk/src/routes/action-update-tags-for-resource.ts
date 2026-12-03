import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateTagsForResourceRouter = t.router({
  getActionUpdateTagsForResource: t.procedure
    .input(
      z.object({
        ResourceArn: z.string(),
        TagsToAdd: z.array(TagSchema).exactOptional(),
        TagsToRemove: z.array(TagKeySchema).exactOptional(),
        Action: z.literal('UpdateTagsForResource'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateTagsForResource: t.procedure
    .input(
      z.object({ Action: z.literal('UpdateTagsForResource'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
