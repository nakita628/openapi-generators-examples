import { os } from '@orpc/server'
import {
  RejectQualificationRequestRequestSchema,
  RejectQualificationRequestResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    description:
      "<p> The <code>RejectQualificationRequest</code> operation rejects a user's request for a Qualification. </p> <p> You can provide a text message explaining why the request was rejected. The Worker who made the request can see this message.</p>",
    successDescription: 'Success',
  })
  .input(RejectQualificationRequestRequestSchema)
  .output(RejectQualificationRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
