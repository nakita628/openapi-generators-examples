import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SourceUri: v.optional(
        v.intersect([
          SourceUriSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only artifacts with the specified source URI.'),
          ),
        ]),
      ),
      ArtifactType: v.optional(
        v.intersect([
          String256Schema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only artifacts of the specified type.'),
          ),
        ]),
      ),
      CreatedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only artifacts created on or after the specified time.',
            ),
          ),
        ]),
      ),
      CreatedBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only artifacts created on or before the specified time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortArtifactsBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The property used to sort results. The default value is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order. The default value is <code>Descending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListArtifactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
