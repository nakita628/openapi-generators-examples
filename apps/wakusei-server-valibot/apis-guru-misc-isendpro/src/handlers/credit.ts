import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ keyid: v.string(), credit: v.picklist(['1', '2']) }))
  .output(CreditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
