import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ServiceInstancesCollectionSchema,
  ServiceInventoriesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  SourceSchema,
  SourcesCollectionSchema,
  TasksCollectionSchema,
} from '../components'

export const getSources = os
  .route({
    method: 'GET',
    path: '/sources',
    tags: ['Source'],
    summary: 'List Sources',
    description: 'Returns an array of Source objects',
    successDescription: 'Sources collection',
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
  .output(SourcesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesId = os
  .route({
    method: 'GET',
    path: '/sources/{id}',
    tags: ['Source'],
    summary: 'Show an existing Source',
    description: 'Returns a Source object',
    successDescription: 'Source info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesIdIncrementalRefresh = os
  .route({
    method: 'PATCH',
    path: '/sources/{id}/incremental_refresh',
    tags: ['Source'],
    summary: 'Incremental Refresh an existing Source',
    description: 'Incremental Refresh a source object',
    successStatus: 204,
    successDescription: 'Updated, no content',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesIdRefresh = os
  .route({
    method: 'PATCH',
    path: '/sources/{id}/refresh',
    tags: ['Source'],
    summary: ' Refresh an existing Source',
    description: 'Refresh a source object',
    successStatus: 204,
    successDescription: 'Updated, no content',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesIdServiceInstances = os
  .route({
    method: 'GET',
    path: '/sources/{id}/service_instances',
    tags: ['Source'],
    summary: 'List ServiceInstances for Source',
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

export const getSourcesIdServiceInventories = os
  .route({
    method: 'GET',
    path: '/sources/{id}/service_inventories',
    tags: ['Source'],
    summary: 'List ServiceInventories for Source',
    description: 'Returns an array of ServiceInventory objects',
    successDescription: 'ServiceInventories collection',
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
  .output(ServiceInventoriesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesIdServiceOfferingNodes = os
  .route({
    method: 'GET',
    path: '/sources/{id}/service_offering_nodes',
    tags: ['Source'],
    summary: 'List ServiceOfferingNodes for Source',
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

export const getSourcesIdServiceOfferings = os
  .route({
    method: 'GET',
    path: '/sources/{id}/service_offerings',
    tags: ['Source'],
    summary: 'List ServiceOfferings for Source',
    description: 'Returns an array of ServiceOffering objects',
    successDescription: 'ServiceOfferings collection',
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
  .output(ServiceOfferingsCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesIdServicePlans = os
  .route({
    method: 'GET',
    path: '/sources/{id}/service_plans',
    tags: ['Source'],
    summary: 'List ServicePlans for Source',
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

export const getSourcesIdTasks = os
  .route({
    method: 'GET',
    path: '/sources/{id}/tasks',
    tags: ['Source'],
    summary: 'List Tasks for Source',
    description: 'Returns an array of Task objects',
    successDescription: 'Tasks collection',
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
  .output(TasksCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
