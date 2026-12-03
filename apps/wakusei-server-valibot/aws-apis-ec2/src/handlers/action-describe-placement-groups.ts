import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      GroupName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PlacementGroupNameSchema),
        ),
      ),
      GroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([PlacementGroupIdSchema, v.any()])),
        ),
      ),
      Action: v.literal('DescribePlacementGroups'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('DescribePlacementGroups'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
