import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeyTypeSchema } from '../components'

export const getActionUntagMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=UntagMFADevice',
    description:
      'Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SerialNumber: v.pipe(
        v.string(),
        v.regex(/[\w+=\/:,.@-]+/),
        v.minCodePoints(9),
        v.maxCodePoints(256),
      ),
      TagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeyTypeSchema),
        v.maxLength(50),
      ),
      Action: v.literal('UntagMFADevice'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUntagMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=UntagMFADevice',
    description:
      'Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('UntagMFADevice'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
