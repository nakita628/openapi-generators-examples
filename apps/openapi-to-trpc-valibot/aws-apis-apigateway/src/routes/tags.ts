import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagsSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(
      v.object({
        resource_arn: v.string(),
        position: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(TagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagsResourceArn: t.procedure
    .input(
      v.object({
        resource_arn: v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(v.object({ resource_arn: v.string(), tagKeys: v.array(StringSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
