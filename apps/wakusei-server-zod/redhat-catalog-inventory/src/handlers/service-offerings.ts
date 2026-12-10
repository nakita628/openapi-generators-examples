import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IDSchema,
  ServiceInstancesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  TagSchema,
} from '../components'

export const getServiceOfferings = os
  .route({
    method: 'GET',
    path: '/service_offerings',
    tags: ['ServiceOffering'],
    summary: 'List ServiceOfferings',
    description: 'Returns an array of ServiceOffering objects',
    successDescription: 'ServiceOfferings collection',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort_by: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
    }),
  )
  .output(ServiceOfferingsCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceOfferingsId = os
  .route({
    method: 'GET',
    path: '/service_offerings/{id}',
    tags: ['ServiceOffering'],
    summary: 'Show an existing ServiceOffering',
    description: 'Returns a ServiceOffering object',
    successDescription: 'ServiceOffering info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(ServiceOfferingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceOfferingsIdAppliedInventoriesTags = os
  .route({
    method: 'POST',
    path: '/service_offerings/{id}/applied_inventories_tags',
    tags: ['ServiceOffering'],
    summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
    description: 'Returns an array of inventories tags',
    successDescription: 'Returns an array of inventories tags for the computing result',
  })
  .input(
    z.object({
      id: z.string().regex(/^\d+$/),
      service_parameters: z
        .object({})
        .meta({
          description:
            'The provider specific parameters needed to compute list of used service inventories',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceOfferingsIdOrder = os
  .route({
    method: 'POST',
    path: '/service_offerings/{id}/order',
    tags: ['ServiceOffering'],
    summary: 'Order an existing ServiceOffering',
    description: 'Returns a Task id',
    successDescription: 'Returns a task ID for the order',
  })
  .input(
    z.object({
      id: z.string().regex(/^\d+$/),
      service_parameters: z
        .object({})
        .meta({ description: 'JSON object with provisioning parameters' })
        .exactOptional(),
      provider_control_parameters: z
        .object({})
        .meta({
          description:
            'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
        })
        .exactOptional(),
      service_plan_id: IDSchema.exactOptional(),
    }),
  )
  .output(z.object({ task_id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceOfferingsIdServiceInstances = os
  .route({
    method: 'GET',
    path: '/service_offerings/{id}/service_instances',
    tags: ['ServiceOffering'],
    summary: 'List ServiceInstances for ServiceOffering',
    description: 'Returns an array of ServiceInstance objects',
    successDescription: 'ServiceInstances collection',
  })
  .input(
    z.object({
      id: z.string().regex(/^\d+$/),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort_by: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
    }),
  )
  .output(ServiceInstancesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceOfferingsIdServiceOfferingNodes = os
  .route({
    method: 'GET',
    path: '/service_offerings/{id}/service_offering_nodes',
    tags: ['ServiceOffering'],
    summary: 'List ServiceOfferingNodes for ServiceOffering',
    description: 'Returns an array of ServiceOfferingNode objects',
    successDescription: 'ServiceOfferingNodes collection',
  })
  .input(
    z.object({
      id: z.string().regex(/^\d+$/),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort_by: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
    }),
  )
  .output(ServiceOfferingNodesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceOfferingsIdServicePlans = os
  .route({
    method: 'GET',
    path: '/service_offerings/{id}/service_plans',
    tags: ['ServiceOffering'],
    summary: 'List ServicePlans for ServiceOffering',
    description: 'Returns an array of ServicePlan objects',
    successDescription: 'ServicePlans collection',
  })
  .input(
    z.object({
      id: z.string().regex(/^\d+$/),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort_by: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
    }),
  )
  .output(ServicePlansCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
