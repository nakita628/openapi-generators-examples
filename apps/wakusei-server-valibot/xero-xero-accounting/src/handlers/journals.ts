import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      paymentsOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(
    v.object({
      JournalID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      JournalNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
