import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{ResourceArn}',
    description:
      'A list of tags that are associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    successDescription: 'Success',
  })
  .input(type({ ResourceArn: type('string') }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description:
      'The resource to tag. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string'),
      tags: type({ '[string]': StringSchema }).describe(
        'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'The resource to untag.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string'),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
