import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const untagStreamRouter = t.router({
  postUntagStream: t.procedure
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
              'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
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
            v.description('The name of the stream that you want to remove tags from.'),
          ),
        ),
        TagKeyList: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of the keys of the tags that you want to remove.'),
        ),
      }),
    )
    .output(UntagStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
