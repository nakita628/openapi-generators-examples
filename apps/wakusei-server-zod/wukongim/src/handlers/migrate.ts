import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      status: z.string().meta({ description: 'Migration status' }).exactOptional(),
      message: z.string().meta({ description: 'Migration message' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
