import { os } from '@orpc/server'
import { type } from 'arktype'
import { CaseTrackRequestSchema, CaseTrackSchema, SuccessSchema } from '../components'

export const putCaseTrack = os
  .route({
    method: 'PUT',
    path: '/caseTrack',
    tags: ['Case Tracking API'],
    summary: 'Add Case Track for the requested Case Id.',
    description: 'Track the specified case.',
  })
  .input(CaseTrackRequestSchema)
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseTrackCaseId = os
  .route({
    method: 'GET',
    path: '/caseTrack/{caseId}',
    tags: ['Case Tracking API'],
    summary: 'Get Case Track for a requested Case Id.',
    description: 'Retrieve case tracking information for the specified caseId value.',
  })
  .input(
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
  .output(CaseTrackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCaseTrackCaseId = os
  .route({
    method: 'DELETE',
    path: '/caseTrack/{caseId}',
    tags: ['Case Tracking API'],
    summary: 'Remove Case Track for a specific Case Id.',
    description: 'Remove Case Track for a specific Case Id.',
  })
  .input(
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
