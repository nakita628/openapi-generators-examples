import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(FileMigrationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
