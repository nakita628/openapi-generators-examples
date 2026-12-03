import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  DirectionSchema,
  QueryFiltersSchema,
  QueryLineageMaxDepthSchema,
  QueryLineageResponseSchema,
  QueryLineageStartArnsSchema,
} from '../components'

export const postXAmzTargetSageMakerQueryLineage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.QueryLineage',
    description:
      'Use this action to inspect your lineage and discover relationships between entities. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/querying-lineage-entities.html"> Querying Lineage Entities</a> in the <i>Amazon SageMaker Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'StartArns?': type(QueryLineageStartArnsSchema).and(
        type('unknown').describe(
          'A list of resource Amazon Resource Name (ARN) that represent the starting point for your lineage query.',
        ),
      ),
      'Direction?': type(DirectionSchema).and(
        type('unknown').describe(
          'Associations between lineage entities have a direction. This parameter determines the direction from the StartArn(s) that the query traverses.',
        ),
      ),
      'IncludeEdges?': type(BooleanSchema).and(
        type('unknown').describe(
          ' Setting this value to <code>True</code> retrieves not only the entities of interest but also the <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking-entities.html">Associations</a> and lineage entities on the path. Set to <code>False</code> to only return lineage entities that match your query.',
        ),
      ),
      'Filters?': type(QueryFiltersSchema).and(
        type('unknown').describe(
          "<p>A set of filtering parameters that allow you to specify which entities should be returned.</p> <ul> <li> <p>Properties - Key-value pairs to match on the lineage entities' properties.</p> </li> <li> <p>LineageTypes - A set of lineage entity types to match on. For example: <code>TrialComponent</code>, <code>Artifact</code>, or <code>Context</code>.</p> </li> <li> <p>CreatedBefore - Filter entities created before this date.</p> </li> <li> <p>ModifiedBefore - Filter entities modified before this date.</p> </li> <li> <p>ModifiedAfter - Filter entities modified after this date.</p> </li> </ul>",
        ),
      ),
      'MaxDepth?': type(QueryLineageMaxDepthSchema).and(
        type('unknown').describe(
          'The maximum depth in lineage relationships from the <code>StartArns</code> that are traversed. Depth is a measure of the number of <code>Associations</code> from the <code>StartArn</code> entity to the matched results.',
        ),
      ),
    }),
  )
  .output(QueryLineageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
