import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ JournalID: type('string.uuid') }))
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
    type({
      JournalNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
