import { os } from '@orpc/server'
import { DeleteAssociationRequestSchema, DeleteAssociationResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeleteAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteAssociation',
    description:
      "<p>Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the <code>Targets</code> parameter, then you must delete the association by using the association ID.</p> <p>When you disassociate a document from a managed node, it doesn't change the configuration of the node. To change the configuration state of a managed node after you disassociate a document, you must create a new document with the desired configuration and associate it with the node.</p>",
    successDescription: 'Success',
  })
  .input(DeleteAssociationRequestSchema)
  .output(DeleteAssociationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
