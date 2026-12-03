import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListArtifactsResponseSchema,
  SortArtifactsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListArtifactsRouter = t.router({
  postXAmzTargetSageMakerListArtifacts: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SourceUri: v.intersect([
            SourceUriSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only artifacts with the specified source URI.'),
            ),
          ]),
          ArtifactType: v.intersect([
            String256Schema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only artifacts of the specified type.'),
            ),
          ]),
          CreatedAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only artifacts created on or after the specified time.',
              ),
            ),
          ]),
          CreatedBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only artifacts created on or before the specified time.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortArtifactsBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The property used to sort results. The default value is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order. The default value is <code>Descending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListArtifactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
