import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionAddTagsToResource = os
  .route({
    method: 'GET',
    path: '/#Action=AddTagsToResource',
    description:
      'Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceName: z.string(),
      Tags: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      ),
      Action: z.literal('AddTagsToResource'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddTagsToResource = os
  .route({
    method: 'POST',
    path: '/#Action=AddTagsToResource',
    description:
      'Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
