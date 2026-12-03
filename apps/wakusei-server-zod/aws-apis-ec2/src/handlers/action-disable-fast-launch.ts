import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableFastLaunch = os
  .route({
    method: 'GET',
    path: '/#Action=DisableFastLaunch',
    description:
      '<p>Discontinue faster launching for a Windows AMI, and clean up existing pre-provisioned snapshots. When you disable faster launching, the AMI uses the standard launch process for each instance. All pre-provisioned snapshots must be removed before you can enable faster launching again.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ImageId: z.string(),
      Force: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisableFastLaunch'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableFastLaunch = os
  .route({
    method: 'POST',
    path: '/#Action=DisableFastLaunch',
    description:
      '<p>Discontinue faster launching for a Windows AMI, and clean up existing pre-provisioned snapshots. When you disable faster launching, the AMI uses the standard launch process for each instance. All pre-provisioned snapshots must be removed before you can enable faster launching again.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DisableFastLaunch'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
