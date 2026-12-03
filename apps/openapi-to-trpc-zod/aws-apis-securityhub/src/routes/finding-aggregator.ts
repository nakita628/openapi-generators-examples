import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        RegionLinkingMode: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
          }),
        Regions: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region. </p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateFindingAggregatorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFindingAggregatorDeleteFindingAggregatorArn: t.procedure
    .input(z.object({ FindingAggregatorArn: z.string().regex(/.*\S.*/) }))
    .output(DeleteFindingAggregatorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingAggregatorGetFindingAggregatorArn: t.procedure
    .input(z.object({ FindingAggregatorArn: z.string().regex(/.*\S.*/) }))
    .output(GetFindingAggregatorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFindingAggregatorList: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListFindingAggregatorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFindingAggregatorUpdate: t.procedure
    .input(
      z.object({
        FindingAggregatorArn: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The ARN of the finding aggregator. To obtain the ARN, use <code>ListFindingAggregators</code>.',
          }),
        RegionLinkingMode: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
          }),
        Regions: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateFindingAggregatorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
