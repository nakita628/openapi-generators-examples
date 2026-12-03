import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateFindingAggregatorResponseSchema,
  DeleteFindingAggregatorResponseSchema,
  GetFindingAggregatorResponseSchema,
  ListFindingAggregatorsResponseSchema,
  NonEmptyStringSchema,
  UpdateFindingAggregatorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const findingAggregatorRouter = t.router({
  postFindingAggregatorCreate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFindingAggregatorDeleteFindingAggregatorArn: t.procedure
    .input(v.object({ FindingAggregatorArn: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(DeleteFindingAggregatorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingAggregatorGetFindingAggregatorArn: t.procedure
    .input(v.object({ FindingAggregatorArn: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetFindingAggregatorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingAggregatorList: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        }),
      ),
    )
    .output(ListFindingAggregatorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFindingAggregatorUpdate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
