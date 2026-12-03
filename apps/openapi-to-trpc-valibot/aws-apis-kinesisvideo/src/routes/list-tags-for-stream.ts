import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const listTagsForStreamRouter = t.router({
  postListTagsForStream: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9+\/=]*/),
              v.minCodePoints(0),
              v.maxCodePoints(512),
            ),
            v.description(
              'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
            ),
          ),
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream that you want to list tags for.'),
          ),
        }),
      ),
    )
    .output(ListTagsForStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
