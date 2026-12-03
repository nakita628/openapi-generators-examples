import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeleteAssessmentFrameworkShareResponseSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
} from '../components'

export const deleteAssessmentFrameworkShareRequestsRequestIdRequestType = os
  .route({
    method: 'DELETE',
    path: '/assessmentFrameworkShareRequests/{requestId}#requestType',
    description: ' Deletes a share request for a custom framework in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
      requestType: v.picklist(['SENT', 'RECEIVED']),
    }),
  )
  .output(DeleteAssessmentFrameworkShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentFrameworkShareRequestsRequestId = os
  .route({
    method: 'PUT',
    path: '/assessmentFrameworkShareRequests/{requestId}',
    description: ' Updates a share request for a custom framework in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
      requestType: v.pipe(
        v.picklist(['SENT', 'RECEIVED']),
        v.description(
          'Specifies whether the share request is a sent request or a received request.',
        ),
      ),
      action: v.pipe(
        v.picklist(['ACCEPT', 'DECLINE', 'REVOKE']),
        v.description('Specifies the update action for the share request.'),
      ),
    }),
  )
  .output(UpdateAssessmentFrameworkShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
