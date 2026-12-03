import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const getCamActivity = os
  .route({
    method: 'GET',
    path: '/cam/activity',
    tags: ['cam'],
    summary: 'Returns list of models',
    successDescription: 'Success',
  })
  .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamInstanceId = os
  .route({
    method: 'GET',
    path: '/cam/instance/{id}',
    tags: ['cam'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      title: z.string().exactOptional(),
      contributor: z.string().exactOptional(),
    }),
  )
  .output(z.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamInstances = os
  .route({
    method: 'GET',
    path: '/cam/instances',
    tags: ['cam'],
    summary: 'Returns list of all instances',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamModel = os
  .route({
    method: 'GET',
    path: '/cam/model',
    tags: ['cam'],
    summary: 'Returns list of ALL models',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamModelContributors = os
  .route({
    method: 'GET',
    path: '/cam/model/contributors',
    tags: ['cam'],
    summary: 'Returns list of all contributors across all models',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamModelProperties = os
  .route({
    method: 'GET',
    path: '/cam/model/properties',
    tags: ['cam'],
    summary: 'Returns list of all properties used across all models',
    successDescription: 'Success',
  })
  .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamModelPropertyValues = os
  .route({
    method: 'GET',
    path: '/cam/model/property_values',
    tags: ['cam'],
    summary: 'Returns list property-values for all models',
    successDescription: 'Success',
  })
  .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamModelQuery = os
  .route({
    method: 'GET',
    path: '/cam/model/query',
    tags: ['cam'],
    summary: 'Returns list of models matching query',
    successDescription: 'Success',
  })
  .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamModelId = os
  .route({
    method: 'GET',
    path: '/cam/model/{id}',
    tags: ['cam'],
    summary: 'Returns a complete model',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCamPhysicalInteraction = os
  .route({
    method: 'GET',
    path: '/cam/physical_interaction',
    tags: ['cam'],
    summary: 'Returns list of models',
    successDescription: 'Success',
  })
  .input(z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
