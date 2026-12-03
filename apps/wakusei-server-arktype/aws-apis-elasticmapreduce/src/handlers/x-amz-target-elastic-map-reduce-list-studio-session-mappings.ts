import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdentityTypeSchema,
  ListStudioSessionMappingsOutputSchema,
  XmlStringMaxLen256Schema,
} from '../components'

export const postXAmzTargetElasticMapReduceListStudioSessionMappings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
    description:
      'Returns a list of all user or group session mappings for the Amazon EMR Studio specified by <code>StudioId</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      'StudioId?': type(XmlStringMaxLen256Schema).and(
        type('unknown').describe('The ID of the Amazon EMR Studio.'),
      ),
      'IdentityType?': type(IdentityTypeSchema).and(
        type('unknown').describe(
          'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
        ),
      ),
    }),
  )
  .output(ListStudioSessionMappingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
