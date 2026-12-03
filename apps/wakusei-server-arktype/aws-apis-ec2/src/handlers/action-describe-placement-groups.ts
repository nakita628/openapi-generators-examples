import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'GroupName?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PlacementGroupNameSchema).array(),
      ),
      'GroupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PlacementGroupIdSchema).and('unknown')).array(),
      ),
      Action: type("'DescribePlacementGroups'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DescribePlacementGroups'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
