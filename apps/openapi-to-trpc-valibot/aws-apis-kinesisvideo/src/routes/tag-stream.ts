import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagStreamOutputSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagStreamRouter = t.router({
  postTagStream: t.procedure
    .input(
      v.object({
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
            ),
          ),
        ),
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream that you want to add the tag or tags to.'),
          ),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
          ),
        ),
      }),
    )
    .output(TagStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
