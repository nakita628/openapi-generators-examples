import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMigrateResult = os
  .route({
    method: 'GET',
    path: '/migrate/result',
    tags: ['System'],
    summary: 'Get Migration Result',
    description: 'Get the result of database migration operations',
    successDescription: 'Migration result',
  })
  .output(
    type({
      'status?': type('string').describe('Migration status'),
      'message?': type('string').describe('Migration message'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
