import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Marker: v.optional(v.string()),
      StudioId: v.optional(
        v.intersect([
          XmlStringMaxLen256Schema,
          v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
        ]),
      ),
      IdentityType: v.optional(
        v.intersect([
          IdentityTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListStudioSessionMappingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
