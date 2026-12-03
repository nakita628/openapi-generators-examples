import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Marker: z.string().exactOptional(),
      StudioId: z
        .intersection(
          XmlStringMaxLen256Schema,
          z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
        )
        .exactOptional(),
      IdentityType: z
        .intersection(
          IdentityTypeSchema,
          z
            .any()
            .meta({
              description:
                'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListStudioSessionMappingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
