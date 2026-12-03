import { os } from '@orpc/server'
import {
  DisassociateQualificationFromWorkerRequestSchema,
  DisassociateQualificationFromWorkerResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorker = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    description:
      '<p> The <code>DisassociateQualificationFromWorker</code> revokes a previously granted Qualification from a user. </p> <p> You can provide a text message explaining why the Qualification was revoked. The user who had the Qualification can see this message. </p>',
    successDescription: 'Success',
  })
  .input(DisassociateQualificationFromWorkerRequestSchema)
  .output(DisassociateQualificationFromWorkerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
