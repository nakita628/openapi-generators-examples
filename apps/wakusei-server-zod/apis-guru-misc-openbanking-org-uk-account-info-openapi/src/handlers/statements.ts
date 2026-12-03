import { os } from '@orpc/server'
import * as z from 'zod'
import { OBReadStatement2Schema } from '../components'

export const getStatements = os
  .route({
    method: 'GET',
    path: '/statements',
    tags: ['Statements'],
    summary: 'Get Statements',
    successDescription: 'Statements Read',
  })
  .input(
    z.object({
      fromStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      toStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(OBReadStatement2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
