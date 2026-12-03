import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const postUntagResource = os
  .route({
    method: 'POST',
    path: '/UntagResource',
    description:
      'Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an <code>aws:</code> prefix).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceARN: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      ),
      TagKeys: v.pipe(
        v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
        v.description(
          'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
        ),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
