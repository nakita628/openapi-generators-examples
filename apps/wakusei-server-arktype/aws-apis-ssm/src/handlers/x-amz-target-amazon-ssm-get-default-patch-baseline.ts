import { os } from '@orpc/server'
import {
  GetDefaultPatchBaselineRequestSchema,
  GetDefaultPatchBaselineResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetDefaultPatchBaseline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
    description:
      "<p>Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.</p> <p>If you don't specify an operating system value, the default patch baseline for Windows is returned.</p>",
    successDescription: 'Success',
  })
  .input(GetDefaultPatchBaselineRequestSchema)
  .output(GetDefaultPatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
