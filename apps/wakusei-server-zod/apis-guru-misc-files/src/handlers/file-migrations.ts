import { os } from '@orpc/server'
import * as z from 'zod'
import { FileMigrationEntitySchema } from '../components'

export const getFileMigrationsId = os
  .route({
    method: 'GET',
    path: '/file_migrations/{id}',
    tags: ['file_migrations'],
    summary: 'Show File Migration',
    description: 'Show File Migration',
    successDescription: 'The FileMigrations object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(FileMigrationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
