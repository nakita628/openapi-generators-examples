import { os } from '@orpc/server'
import {
  UpdateDocumentDefaultVersionRequestSchema,
  UpdateDocumentDefaultVersionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMUpdateDocumentDefaultVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
    description:
      '<p>Set the default version of a document. </p> <note> <p>If you change a document version for a State Manager association, Systems Manager immediately runs the association unless you previously specifed the <code>apply-only-at-cron-interval</code> parameter.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateDocumentDefaultVersionRequestSchema)
  .output(UpdateDocumentDefaultVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
