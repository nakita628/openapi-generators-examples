import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ResourceName: v.string(),
      Tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
      Action: v.literal('AddTagsToResource'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('AddTagsToResource'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
