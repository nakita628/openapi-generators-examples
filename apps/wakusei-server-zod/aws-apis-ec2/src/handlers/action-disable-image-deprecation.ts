import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableImageDeprecation = os
  .route({
    method: 'GET',
    path: '/#Action=DisableImageDeprecation',
    description:
      '<p>Cancels the deprecation of the specified AMI.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ImageId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisableImageDeprecation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableImageDeprecation = os
  .route({
    method: 'POST',
    path: '/#Action=DisableImageDeprecation',
    description:
      '<p>Cancels the deprecation of the specified AMI.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DisableImageDeprecation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
