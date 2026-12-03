import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceOutputSchema } from '../components'

export const postUntagResource = os
  .route({
    method: 'POST',
    path: '/UntagResource',
    description:
      "Removes one or more tags from a signaling channel. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
        ),
      ),
      TagKeyList: v.pipe(
        v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
        v.description('A list of the keys of the tags that you want to remove.'),
      ),
    }),
  )
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
