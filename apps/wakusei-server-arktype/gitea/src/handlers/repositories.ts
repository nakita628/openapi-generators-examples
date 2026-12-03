import { os } from '@orpc/server'
import { type } from 'arktype'
import { RepositorySchema } from '../components'

export const getRepositoriesId = os
  .route({
    method: 'GET',
    path: '/repositories/{id}',
    tags: ['repository'],
    summary: 'Get a repository by id',
    successDescription: 'Repository',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
