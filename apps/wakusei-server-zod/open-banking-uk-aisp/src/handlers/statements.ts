import { os } from '@orpc/server'
import * as z from 'zod'
import { OBReadStatement2Schema } from '../components'

export const getStatements = os
  .route({
    method: 'GET',
    path: '/statements',
    tags: ['Statements'],
    summary: 'Get Statements',
    description:
      'Enables an AISP to retrieve statement information for account(s) that the PSU has consented to.',
    successDescription: 'Statements Read',
  })
  .input(
    z.object({
      fromStatementDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-01-01T00:00:00'] })
        .exactOptional(),
      toStatementDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-12-31T23:59:59'] })
        .exactOptional(),
    }),
  )
  .output(OBReadStatement2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
