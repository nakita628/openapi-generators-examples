import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(FileMigrationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
