import { os } from '@orpc/server'
import { type } from 'arktype'
import { ImageUrlSchema, ReadOperationResultSchema } from '../components'

export const postReadCoreAsyncBatchAnalyze = os
  .route({
    method: 'POST',
    path: '/read/core/asyncBatchAnalyze',
    description:
      "Use this interface to get the result of a Read operation, employing the state-of-the-art Optical Character Recognition (OCR) algorithms optimized for text-heavy documents. When you use the Read File interface, the response contains a field called 'Operation-Location'. The 'Operation-Location' field contains the URL that you must use for your 'GetReadOperationResult' operation to access OCR results.​",
    successStatus: 202,
    successDescription: 'The service has accepted the request and will start processing later.',
  })
  .input(ImageUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReadOperationsOperationId = os
  .route({
    method: 'GET',
    path: '/read/operations/{operationId}',
    description:
      "This interface is used for getting OCR results of Read operation. The URL to this interface should be retrieved from 'Operation-Location' field returned from Batch Read File interface.",
    successDescription: 'Returns the read operation status.',
  })
  .input(type({ operationId: type('string') }))
  .output(ReadOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
