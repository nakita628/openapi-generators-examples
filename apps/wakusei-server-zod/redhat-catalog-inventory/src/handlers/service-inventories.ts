import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  TagSchema,
  TagsCollectionSchema,
} from '../components'

export const getServiceInventories = os
  .route({
    method: 'GET',
    path: '/service_inventories',
    tags: ['ServiceInventory'],
    summary: 'List ServiceInventories',
    description: 'Returns an array of ServiceInventory objects',
    successDescription: 'ServiceInventories collection',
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
  .output(ServiceInventoriesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceInventoriesId = os
  .route({
    method: 'GET',
    path: '/service_inventories/{id}',
    tags: ['ServiceInventory'],
    summary: 'Show an existing ServiceInventory',
    description: 'Returns a ServiceInventory object',
    successDescription: 'ServiceInventory info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(ServiceInventorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceInventoriesIdTag = os
  .route({
    method: 'POST',
    path: '/service_inventories/{id}/tag',
    tags: ['ServiceInventory'],
    summary: 'Tag a ServiceInventory',
    description: 'Tags a ServiceInventory object',
    successStatus: 201,
    successDescription: 'ServiceInventory tagged successful',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(z.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceInventoriesIdTags = os
  .route({
    method: 'GET',
    path: '/service_inventories/{id}/tags',
    tags: ['ServiceInventory'],
    summary: 'List Tags for ServiceInventory',
    description: 'Returns an array of Tag objects',
    successDescription: 'Tags collection',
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
  .output(TagsCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceInventoriesIdUntag = os
  .route({
    method: 'POST',
    path: '/service_inventories/{id}/untag',
    tags: ['ServiceInventory'],
    summary: 'Untag a ServiceInventory',
    description: 'Untags a ServiceInventory object',
    successStatus: 204,
    successDescription: 'ServiceInventory untagged successfully',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
