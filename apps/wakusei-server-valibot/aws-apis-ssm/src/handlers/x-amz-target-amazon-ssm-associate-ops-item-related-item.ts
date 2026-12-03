import { os } from '@orpc/server'
import {
  AssociateOpsItemRelatedItemRequestSchema,
  AssociateOpsItemRelatedItemResponseSchema,
} from '../components'

export const postXAmzTargetAmazonSSMAssociateOpsItemRelatedItem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
    description:
      'Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are capabilities of Amazon Web Services Systems Manager.',
    successDescription: 'Success',
  })
  .input(AssociateOpsItemRelatedItemRequestSchema)
  .output(AssociateOpsItemRelatedItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
