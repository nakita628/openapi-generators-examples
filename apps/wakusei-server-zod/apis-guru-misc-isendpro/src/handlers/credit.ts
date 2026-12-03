import { os } from '@orpc/server'
import * as z from 'zod'
import { CreditResponseSchema } from '../components'

export const getCredit = os
  .route({
    method: 'GET',
    path: '/credit',
    tags: ['credit'],
    summary: 'Interrogation credit',
    description: 'Retourne le credit existant associe au compte.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ keyid: z.string(), credit: z.enum(['1', '2']) }))
  .output(CreditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
