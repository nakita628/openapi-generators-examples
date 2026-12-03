import { os } from '@orpc/server'
import * as v from 'valibot'
import { RepositoryInfoSchema } from '../components'

export const getRepositories = os
  .route({
    method: 'GET',
    path: '/Repositories',
    tags: ['Plugin'],
    summary: 'Gets all package repositories.',
    successDescription: 'Package repositories returned.',
  })
  .output(v.array(RepositoryInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositories = os
  .route({
    method: 'POST',
    path: '/Repositories',
    tags: ['Plugin'],
    summary: 'Sets the enabled and existing package repositories.',
    successStatus: 204,
    successDescription: 'Package repositories saved.',
  })
  .input(v.array(RepositoryInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
