import { os } from '@orpc/server'
import { CreateDocumentRequestSchema, CreateDocumentResultSchema } from '../components'

export const postXAmzTargetAmazonSSMCreateDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CreateDocument',
    description:
      'Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-ssm-docs.html">Amazon Web Services Systems Manager Documents</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateDocumentRequestSchema)
  .output(CreateDocumentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
