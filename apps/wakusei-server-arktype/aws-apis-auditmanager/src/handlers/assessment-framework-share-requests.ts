import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      requestId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      requestType: type("'SENT' | 'RECEIVED'"),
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
    type({
      requestId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      requestType: type("'SENT' | 'RECEIVED'").describe(
        'Specifies whether the share request is a sent request or a received request.',
      ),
      action: type("'ACCEPT' | 'DECLINE' | 'REVOKE'").describe(
        'Specifies the update action for the share request.',
      ),
    }),
  )
  .output(UpdateAssessmentFrameworkShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
