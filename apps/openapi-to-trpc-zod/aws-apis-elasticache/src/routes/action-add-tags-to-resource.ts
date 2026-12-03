import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsToResourceRouter = t.router({
  getActionAddTagsToResource: t.procedure
    .input(
      z.object({
        ResourceName: z.string(),
        Tags: z.array(z.intersection(TagSchema, z.any())),
        Action: z.literal('AddTagsToResource'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTagsToResource: t.procedure
    .input(z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
