import { os } from '@orpc/server'
import {
  GetLendingAnalysisSummaryRequestSchema,
  GetLendingAnalysisSummaryResponseSchema,
} from '../components'

export const postXAmzTargetTextractGetLendingAnalysisSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Textract.GetLendingAnalysisSummary',
    description:
      "<p>Gets summarized results for the <code>StartLendingAnalysis</code> operation, which analyzes text in a lending document. The returned summary consists of information about documents grouped together by a common document type. Information like detected signatures, page numbers, and split documents is returned with respect to the type of grouped document. </p> <p>You start asynchronous text analysis by calling <code>StartLendingAnalysis</code>, which returns a job identifier (<code>JobId</code>). When the text analysis operation finishes, Amazon Textract publishes a completion status to the Amazon Simple Notification Service (Amazon SNS) topic that's registered in the initial call to <code>StartLendingAnalysis</code>. </p> <p>To get the results of the text analysis operation, first check that the status value published to the Amazon SNS topic is SUCCEEDED. If so, call <code>GetLendingAnalysisSummary</code>, and pass the job identifier (<code>JobId</code>) from the initial call to <code>StartLendingAnalysis</code>.</p>",
    successDescription: 'Success',
  })
  .input(GetLendingAnalysisSummaryRequestSchema)
  .output(GetLendingAnalysisSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
