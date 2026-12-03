import { os } from '@orpc/server'
import {
  DisassociateOpsItemRelatedItemRequestSchema,
  DisassociateOpsItemRelatedItemResponseSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
    description:
      'Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a capability of Amazon Web Services Systems Manager.',
    successDescription: 'Success',
  })
  .input(DisassociateOpsItemRelatedItemRequestSchema)
  .output(DisassociateOpsItemRelatedItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
