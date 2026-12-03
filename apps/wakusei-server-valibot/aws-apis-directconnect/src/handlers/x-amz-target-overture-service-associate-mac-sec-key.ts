import { os } from '@orpc/server'
import { AssociateMacSecKeyRequestSchema, AssociateMacSecKeyResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceAssociateMacSecKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.AssociateMacSecKey',
    description:
      '<p>Associates a MAC Security (MACsec) Connection Key Name (CKN)/ Connectivity Association Key (CAK) pair with an Direct Connect dedicated connection.</p> <p>You must supply either the <code>secretARN,</code> or the CKN/CAK (<code>ckn</code> and <code>cak</code>) pair in the request.</p> <p>For information about MAC Security (MACsec) key considerations, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-key-consideration">MACsec pre-shared CKN/CAK key considerations </a> in the <i>Direct Connect User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(AssociateMacSecKeyRequestSchema)
  .output(AssociateMacSecKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
