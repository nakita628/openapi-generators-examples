import { os } from '@orpc/server'
import { type } from 'arktype'
import { ServiceSchema } from '../components'

export const getServices = os
  .route({
    method: 'GET',
    path: '/services/',
    tags: ['service'],
    summary: 'List add-on services',
    successDescription: 'services',
  })
  .input(type({ 'search?': type('string') }))
  .output(type(ServiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesAddonName = os
  .route({
    method: 'GET',
    path: '/services/{addonName}',
    tags: ['service'],
    summary: 'Get an add-on service',
    successDescription: 'services',
  })
  .input(type({ addonName: type('string') }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesAddonNameManifest = os
  .route({
    method: 'GET',
    path: '/services/{addonName}/manifest',
    tags: ['service'],
    summary: "Get an add-on service's manifest",
    successStatus: 201,
    successDescription: 'retrieving from provider',
  })
  .input(type({ addonName: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
