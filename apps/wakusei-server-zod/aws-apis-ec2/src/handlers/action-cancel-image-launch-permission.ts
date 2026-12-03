import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelImageLaunchPermission = os
  .route({
    method: 'GET',
    path: '/#Action=CancelImageLaunchPermission',
    description:
      'Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cancel-sharing-an-AMI.html"> Cancel having an AMI shared with your Amazon Web Services account</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ImageId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CancelImageLaunchPermission'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelImageLaunchPermission = os
  .route({
    method: 'POST',
    path: '/#Action=CancelImageLaunchPermission',
    description:
      'Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cancel-sharing-an-AMI.html"> Cancel having an AMI shared with your Amazon Web Services account</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CancelImageLaunchPermission'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
