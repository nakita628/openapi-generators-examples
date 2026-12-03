import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      requestId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      requestType: z.enum(['SENT', 'RECEIVED']),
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
    z.object({
      requestId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      requestType: z
        .enum(['SENT', 'RECEIVED'])
        .meta({
          description:
            'Specifies whether the share request is a sent request or a received request.',
        }),
      action: z
        .enum(['ACCEPT', 'DECLINE', 'REVOKE'])
        .meta({ description: 'Specifies the update action for the share request.' }),
    }),
  )
  .output(UpdateAssessmentFrameworkShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
