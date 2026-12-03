import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ImageUrlSchema, ReadOperationResultSchema, TextOperationResultSchema } from './components'

export const contract = {
  postReadCoreAsyncBatchAnalyze: oc
    .route({
      method: 'POST',
      path: '/read/core/asyncBatchAnalyze',
      description:
        "Use this interface to get the result of a Read operation, employing the state-of-the-art Optical Character Recognition (OCR) algorithms optimized for text-heavy documents. When you use the Read File interface, the response contains a field called 'Operation-Location'. The 'Operation-Location' field contains the URL that you must use for your 'GetReadOperationResult' operation to access OCR results.​",
      successStatus: 202,
      successDescription: 'The service has accepted the request and will start processing later.',
    })
    .input(ImageUrlSchema),
  getReadOperationsOperationId: oc
    .route({
      method: 'GET',
      path: '/read/operations/{operationId}',
      description:
        "This interface is used for getting OCR results of Read operation. The URL to this interface should be retrieved from 'Operation-Location' field returned from Batch Read File interface.",
      successDescription: 'Returns the read operation status.',
    })
    .input(v.object({ operationId: v.string() }))
    .output(ReadOperationResultSchema),
  postRecognizeText: oc
    .route({
      method: 'POST',
      path: '/recognizeText',
      description:
        "Recognize Text operation. When you use the Recognize Text interface, the response contains a field called 'Operation-Location'. The 'Operation-Location' field contains the URL that you must use for your Get Recognize Text Operation Result operation.",
      successStatus: 202,
      successDescription:
        "The service has accepted the request and will start processing later. It will return Accepted immediately and include an 'Operation-Location' header. Client side should further query the operation status using the URL specified in this header. The operation ID will expire in 48 hours.",
    })
    .input(
      v.object({
        mode: v.picklist(['Handwritten', 'Printed']),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    ),
  getTextOperationsOperationId: oc
    .route({
      method: 'GET',
      path: '/textOperations/{operationId}',
      description:
        "This interface is used for getting text operation result. The URL to this interface should be retrieved from 'Operation-Location' field returned from Recognize Text interface.",
      successDescription: 'Returns the operation status.',
    })
    .input(v.object({ operationId: v.string() }))
    .output(TextOperationResultSchema),
}
