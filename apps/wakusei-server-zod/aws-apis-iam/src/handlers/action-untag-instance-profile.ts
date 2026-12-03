import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeyTypeSchema } from '../components'

export const getActionUntagInstanceProfile = os
  .route({
    method: 'GET',
    path: '/#Action=UntagInstanceProfile',
    description:
      'Removes the specified tags from the IAM instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceProfileName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeyTypeSchema).max(50),
      ),
      Action: z.literal('UntagInstanceProfile'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUntagInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#Action=UntagInstanceProfile',
    description:
      'Removes the specified tags from the IAM instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UntagInstanceProfile'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
