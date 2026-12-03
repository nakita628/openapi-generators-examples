import { os } from '@orpc/server'
import { type } from 'arktype'
import { RepositoryInfoSchema } from '../components'

export const getRepositories = os
  .route({
    method: 'GET',
    path: '/Repositories',
    tags: ['Package'],
    summary: 'Gets all package repositories.',
    successDescription: 'Package repositories returned.',
  })
  .output(type(RepositoryInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositories = os
  .route({
    method: 'POST',
    path: '/Repositories',
    tags: ['Package'],
    summary: 'Sets the enabled and existing package repositories.',
    successStatus: 204,
    successDescription: 'Package repositories saved.',
  })
  .input(
    type(type(RepositoryInfoSchema).array())
      .or('null')
      .describe('The list of package repositories.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
