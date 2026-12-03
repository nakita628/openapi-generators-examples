import { os } from '@orpc/server'
import * as v from 'valibot'
import { ServiceSchema } from '../components'

export const getServices = os
  .route({
    method: 'GET',
    path: '/services/',
    tags: ['service'],
    summary: 'List add-on services',
    successDescription: 'services',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(ServiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesAddonName = os
  .route({
    method: 'GET',
    path: '/services/{addonName}',
    tags: ['service'],
    summary: 'Get an add-on service',
    successDescription: 'services',
  })
  .input(v.object({ addonName: v.string() }))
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
  .input(v.object({ addonName: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
