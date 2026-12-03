import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      SerialNumber: z
        .string()
        .regex(/[\w+=\/:,.@-]+/)
        .min(9)
        .max(256),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeyTypeSchema).max(50),
      ),
      Action: z.literal('UntagMFADevice'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('UntagMFADevice'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
