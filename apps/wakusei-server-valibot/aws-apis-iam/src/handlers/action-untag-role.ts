import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeyTypeSchema } from '../components'

export const getActionUntagRole = os
  .route({
    method: 'GET',
    path: '/#Action=UntagRole',
    description:
      'Removes the specified tags from the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      TagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeyTypeSchema),
        v.maxLength(50),
      ),
      Action: v.literal('UntagRole'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUntagRole = os
  .route({
    method: 'POST',
    path: '/#Action=UntagRole',
    description:
      'Removes the specified tags from the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('UntagRole'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
