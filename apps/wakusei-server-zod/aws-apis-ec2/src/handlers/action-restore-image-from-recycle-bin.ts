import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRestoreImageFromRecycleBin = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreImageFromRecycleBin',
    description:
      'Restores an AMI from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ImageId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('RestoreImageFromRecycleBin'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreImageFromRecycleBin = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreImageFromRecycleBin',
    description:
      'Restores an AMI from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('RestoreImageFromRecycleBin'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
