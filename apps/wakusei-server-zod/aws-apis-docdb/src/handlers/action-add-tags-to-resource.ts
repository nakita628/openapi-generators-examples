import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionAddTagsToResource = os
  .route({
    method: 'GET',
    path: '/#Action=AddTagsToResource',
    description:
      'Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.',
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
      'Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
