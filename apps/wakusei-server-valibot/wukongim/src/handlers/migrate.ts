import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        status: v.pipe(v.string(), v.description('Migration status')),
        message: v.pipe(v.string(), v.description('Migration message')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
