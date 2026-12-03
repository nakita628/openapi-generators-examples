import { os } from '@orpc/server'
import { CreatePatchBaselineRequestSchema, CreatePatchBaselineResultSchema } from '../components'

export const postXAmzTargetAmazonSSMCreatePatchBaseline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
    description:
      '<p>Creates a patch baseline.</p> <note> <p>For information about valid key-value pairs in <code>PatchFilters</code> for each supported operating system type, see <a>PatchFilter</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreatePatchBaselineRequestSchema)
  .output(CreatePatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
