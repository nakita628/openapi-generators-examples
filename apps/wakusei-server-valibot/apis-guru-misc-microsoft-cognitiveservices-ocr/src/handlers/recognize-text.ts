import { os } from '@orpc/server'
import * as v from 'valibot'

export const postRecognizeText = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
