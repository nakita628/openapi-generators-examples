import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema, TaggableResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteTagsRouter = t.router({
  getActionDeleteTags: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ResourceId: z.array(TaggableResourceIdSchema),
        Tag: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('DeleteTags'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTags: t.procedure
    .input(z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
