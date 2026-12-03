import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeletePlacementGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePlacementGroup',
    description:
      'Deletes the specified placement group. You must terminate all instances in the placement group before you can delete the placement group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      GroupName: z.string(),
      Action: z.literal('DeletePlacementGroup'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeletePlacementGroup'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
