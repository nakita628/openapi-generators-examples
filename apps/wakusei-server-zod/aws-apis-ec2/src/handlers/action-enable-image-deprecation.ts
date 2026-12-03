import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableImageDeprecation = os
  .route({
    method: 'GET',
    path: '/#Action=EnableImageDeprecation',
    description:
      '<p>Enables deprecation of the specified AMI at the specified date and time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ImageId: z.string(),
      DeprecateAt: z.iso.datetime({ offset: true }),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('EnableImageDeprecation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableImageDeprecation = os
  .route({
    method: 'POST',
    path: '/#Action=EnableImageDeprecation',
    description:
      '<p>Enables deprecation of the specified AMI at the specified date and time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('EnableImageDeprecation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
