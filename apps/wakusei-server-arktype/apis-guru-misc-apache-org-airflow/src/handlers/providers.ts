import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionInfoSchema, ProviderCollectionSchema } from '../components'

export const getProviders = os
  .route({
    method: 'GET',
    path: '/providers',
    tags: ['Provider'],
    summary: 'List providers',
    description: 'Get a list of providers.\n\n*New in version 2.1.0*\n',
    successDescription: 'List of providers.',
  })
  .output(type(ProviderCollectionSchema).and(CollectionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
