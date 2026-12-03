import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResponseSchema,
  TagResourceResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const tagsResourceArnRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The new or modified tags for the resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
