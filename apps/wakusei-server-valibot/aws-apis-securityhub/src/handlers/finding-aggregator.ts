import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateFindingAggregatorResponseSchema,
  DeleteFindingAggregatorResponseSchema,
  GetFindingAggregatorResponseSchema,
  ListFindingAggregatorsResponseSchema,
  NonEmptyStringSchema,
  UpdateFindingAggregatorResponseSchema,
} from '../components'

export const postFindingAggregatorCreate = os
  .route({
    method: 'POST',
    path: '/findingAggregator/create',
    description:
      '<p>Used to enable finding aggregation. Must be called from the aggregation Region.</p> <p>For more details about cross-Region replication, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/finding-aggregation.html">Configuring finding aggregation</a> in the <i>Security Hub User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      RegionLinkingMode: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
        ),
      ),
      Regions: v.optional(
        v.pipe(
          v.array(NonEmptyStringSchema),
          v.description(
            '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region. </p>',
          ),
        ),
      ),
    }),
  )
  .output(CreateFindingAggregatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFindingAggregatorDeleteFindingAggregatorArn = os
  .route({
    method: 'DELETE',
    path: '/findingAggregator/delete/{FindingAggregatorArn}',
    description:
      '<p>Deletes a finding aggregator. When you delete the finding aggregator, you stop finding aggregation.</p> <p>When you stop finding aggregation, findings that were already aggregated to the aggregation Region are still visible from the aggregation Region. New findings and finding updates are not aggregated. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ FindingAggregatorArn: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(DeleteFindingAggregatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFindingAggregatorGetFindingAggregatorArn = os
  .route({
    method: 'GET',
    path: '/findingAggregator/get/{FindingAggregatorArn}',
    description: 'Returns the current finding aggregation configuration.',
    successDescription: 'Success',
  })
  .input(v.object({ FindingAggregatorArn: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(GetFindingAggregatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFindingAggregatorList = os
  .route({
    method: 'GET',
    path: '/findingAggregator/list',
    description:
      'If finding aggregation is enabled, then <code>ListFindingAggregators</code> returns the ARN of the finding aggregator. You can run this operation from any Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(ListFindingAggregatorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFindingAggregatorUpdate = os
  .route({
    method: 'PATCH',
    path: '/findingAggregator/update',
    description:
      '<p>Updates the finding aggregation configuration. Used to update the Region linking mode and the list of included or excluded Regions. You cannot use <code>UpdateFindingAggregator</code> to change the aggregation Region.</p> <p>You must run <code>UpdateFindingAggregator</code> from the current aggregation Region. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      FindingAggregatorArn: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          'The ARN of the finding aggregator. To obtain the ARN, use <code>ListFindingAggregators</code>.',
        ),
      ),
      RegionLinkingMode: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
        ),
      ),
      Regions: v.optional(
        v.pipe(
          v.array(NonEmptyStringSchema),
          v.description(
            '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region.</p>',
          ),
        ),
      ),
    }),
  )
  .output(UpdateFindingAggregatorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
