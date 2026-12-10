import { os } from '@orpc/server'
import * as v from 'valibot'
import { ServiceOfferingNodeSchema, ServiceOfferingNodesCollectionSchema } from '../components'

export const getServiceOfferingNodes = os
  .route({
    method: 'GET',
    path: '/service_offering_nodes',
    tags: ['ServiceOfferingNode'],
    summary: 'List ServiceOfferingNodes',
    description: 'Returns an array of ServiceOfferingNode objects',
    successDescription: 'ServiceOfferingNodes collection',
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
  .output(ServiceOfferingNodesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceOfferingNodesId = os
  .route({
    method: 'GET',
    path: '/service_offering_nodes/{id}',
    tags: ['ServiceOfferingNode'],
    summary: 'Show an existing ServiceOfferingNode',
    description: 'Returns a ServiceOfferingNode object',
    successDescription: 'ServiceOfferingNode info',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
  .output(ServiceOfferingNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
