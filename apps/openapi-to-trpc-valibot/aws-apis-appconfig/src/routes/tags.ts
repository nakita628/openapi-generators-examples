import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceTagsSchema, TagKeySchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(ResourceTagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
