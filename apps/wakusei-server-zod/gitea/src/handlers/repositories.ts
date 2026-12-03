import { os } from '@orpc/server'
import * as z from 'zod'
import { RepositorySchema } from '../components'

export const getRepositoriesId = os
  .route({
    method: 'GET',
    path: '/repositories/{id}',
    tags: ['repository'],
    summary: 'Get a repository by id',
    successDescription: 'Repository',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
