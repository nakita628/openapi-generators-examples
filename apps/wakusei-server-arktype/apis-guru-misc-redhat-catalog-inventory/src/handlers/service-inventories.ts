import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'sort_by?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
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
  .input(type({ id: type('string').and(/^\d+$/) }))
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
  .input(type({ id: type('string').and(/^\d+$/) }))
  .output(type(TagSchema).array())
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
    type({
      id: type('string').and(/^\d+$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'sort_by?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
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
  .input(type({ id: type('string').and(/^\d+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
