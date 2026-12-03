import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeletePlacementGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePlacementGroup',
    description:
      'Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      GroupName: v.string(),
      Action: v.literal('DeletePlacementGroup'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePlacementGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePlacementGroup',
    description:
      'Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeletePlacementGroup'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
