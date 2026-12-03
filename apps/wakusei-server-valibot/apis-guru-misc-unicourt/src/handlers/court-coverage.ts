import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      courtId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['CORTV4vCEaKrhystBz'] }),
      ),
    }),
  )
  .output(CourtCoverageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
