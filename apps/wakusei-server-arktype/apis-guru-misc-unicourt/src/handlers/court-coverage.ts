import { os } from '@orpc/server'
import { type } from 'arktype'
import { CourtCoverageSchema } from '../components'

export const getCourtCoverageCourtId = os
  .route({
    method: 'GET',
    path: '/courtCoverage/{courtId}',
    tags: ['Court Availability API'],
    summary: 'Gets Court Coverage of all courts of specific type.',
    description: 'Gets Court Coverage of all courts.',
    successDescription: 'The request is received.',
  })
  .input(
    type({
      courtId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
  .output(CourtCoverageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
