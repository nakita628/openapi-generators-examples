import { os } from '@orpc/server'
import * as z from 'zod'
import { JournalsSchema } from '../components'

export const getJournals = os
  .route({
    method: 'GET',
    path: '/Journals',
    tags: ['Accounting'],
    summary: 'Retrieves journals',
    successDescription: 'Success - return response of type Journals array with all Journals',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      paymentsOnly: z.stringbool().exactOptional(),
    }),
  )
  .output(JournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJournalsJournalID = os
  .route({
    method: 'GET',
    path: '/Journals/{JournalID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific journal using a unique journal Id.',
    successDescription: 'Success - return response of type Journals array with specified Journal',
  })
  .input(z.object({ JournalID: z.uuid() }))
  .output(JournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJournalsJournalNumber = os
  .route({
    method: 'GET',
    path: '/Journals/{JournalNumber}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific journal using a unique journal number.',
    successDescription: 'Success - return response of type Journals array with specified Journal',
  })
  .input(
    z.object({
      JournalNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
