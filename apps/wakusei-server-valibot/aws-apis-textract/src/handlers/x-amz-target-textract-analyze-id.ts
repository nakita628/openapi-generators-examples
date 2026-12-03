import { os } from '@orpc/server'
import { AnalyzeIDRequestSchema, AnalyzeIDResponseSchema } from '../components'

export const postXAmzTargetTextractAnalyzeID = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Textract.AnalyzeID',
    description:
      "Analyzes identity documents for relevant information. This information is extracted and returned as <code>IdentityDocumentFields</code>, which records both the normalized field and value of the extracted text. Unlike other Amazon Textract operations, <code>AnalyzeID</code> doesn't return any Geometry data.",
    successDescription: 'Success',
  })
  .input(AnalyzeIDRequestSchema)
  .output(AnalyzeIDResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
