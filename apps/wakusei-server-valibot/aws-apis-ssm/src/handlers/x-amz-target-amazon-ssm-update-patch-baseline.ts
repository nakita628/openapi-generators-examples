import { os } from '@orpc/server'
import { UpdatePatchBaselineRequestSchema, UpdatePatchBaselineResultSchema } from '../components'

export const postXAmzTargetAmazonSSMUpdatePatchBaseline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
    description:
      '<p>Modifies an existing patch baseline. Fields not specified in the request are left unchanged.</p> <note> <p>For information about valid key-value pairs in <code>PatchFilters</code> for each supported operating system type, see <a>PatchFilter</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdatePatchBaselineRequestSchema)
  .output(UpdatePatchBaselineResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
