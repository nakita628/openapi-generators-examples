import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagStreamOutputSchema } from '../components'

export const postUntagStream = os
  .route({
    method: 'POST',
    path: '/untagStream',
    description:
      "<p>Removes one or more tags from a stream. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.</p> <p>In the request, you must provide the <code>StreamName</code> or <code>StreamARN</code>.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StreamARN: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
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
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
