import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListArtifactsResponseSchema,
  SortArtifactsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListArtifacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListArtifacts',
    description: 'Lists the artifacts in your account and their properties.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SourceUri: z
        .intersection(
          SourceUriSchema,
          z
            .any()
            .meta({
              description: 'A filter that returns only artifacts with the specified source URI.',
            }),
        )
        .exactOptional(),
      ArtifactType: z
        .intersection(
          String256Schema,
          z
            .any()
            .meta({ description: 'A filter that returns only artifacts of the specified type.' }),
        )
        .exactOptional(),
      CreatedAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only artifacts created on or after the specified time.',
            }),
        )
        .exactOptional(),
      CreatedBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only artifacts created on or before the specified time.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          SortArtifactsBySchema,
          z
            .any()
            .meta({
              description:
                'The property used to sort results. The default value is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({ description: 'The sort order. The default value is <code>Descending</code>.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListArtifactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
