import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesResourceArnTags: t.procedure
    .input(z.object({ ResourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesResourceArnTags: t.procedure
    .input(
      z.object({
        ResourceArn: z.string(),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
          }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesResourceArnTagsKeys: t.procedure
    .input(z.object({ ResourceArn: z.string(), keys: z.array(TagKeySchema).min(1).max(200) }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
