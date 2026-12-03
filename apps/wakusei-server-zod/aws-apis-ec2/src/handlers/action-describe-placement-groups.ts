import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, PlacementGroupIdSchema, PlacementGroupNameSchema } from '../components'

export const getActionDescribePlacementGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePlacementGroups',
    description:
      'Describes the specified placement groups or all of your placement groups. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      GroupName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PlacementGroupNameSchema),
        )
        .exactOptional(),
      GroupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(PlacementGroupIdSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('DescribePlacementGroups'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePlacementGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePlacementGroups',
    description:
      'Describes the specified placement groups or all of your placement groups. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribePlacementGroups'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
