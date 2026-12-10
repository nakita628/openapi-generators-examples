import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'object' }),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'object' }),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
  .output(v.array(TagSchema))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^\d+$/)),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'object' }),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'object' }),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
