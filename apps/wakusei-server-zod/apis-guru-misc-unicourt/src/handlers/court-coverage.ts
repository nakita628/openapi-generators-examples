import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      courtId: z
        .string()
        .length(18)
        .meta({ examples: ['CORTV4vCEaKrhystBz'] }),
    }),
  )
  .output(CourtCoverageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
