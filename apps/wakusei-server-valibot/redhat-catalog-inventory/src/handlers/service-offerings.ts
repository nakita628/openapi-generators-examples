import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^\d+$/)),
      service_parameters: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'The provider specific parameters needed to compute list of used service inventories',
          ),
        ),
      ),
    }),
  )
  .output(v.array(TagSchema))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^\d+$/)),
      service_parameters: v.optional(
        v.pipe(v.object({}), v.description('JSON object with provisioning parameters')),
      ),
      provider_control_parameters: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
          ),
        ),
      ),
      service_plan_id: v.optional(IDSchema),
    }),
  )
  .output(v.partial(v.object({ task_id: v.string() })))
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
  .output(ServicePlansCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
