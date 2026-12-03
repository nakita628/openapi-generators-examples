import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
