import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListInstanceProfileTags = os
  .route({
    method: 'GET',
    path: '/#Action=ListInstanceProfileTags',
    description:
      'Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceProfileName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Marker: z
        .string()
        .regex(/[\u0020-\u00FF]+/)
        .min(1)
        .max(320)
        .exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      Action: z.literal('ListInstanceProfileTags'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListInstanceProfileTags = os
  .route({
    method: 'POST',
    path: '/#Action=ListInstanceProfileTags',
    description:
      'Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('ListInstanceProfileTags'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
