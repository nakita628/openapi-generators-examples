import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ResourceName: type('string'),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'AddTagsToResource'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'AddTagsToResource'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
