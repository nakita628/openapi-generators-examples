import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string').and(/^\d+$/) }))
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
    type({
      id: type('string').and(/^\d+$/),
      'service_parameters?': type({}).describe(
        'The provider specific parameters needed to compute list of used service inventories',
      ),
    }),
  )
  .output(type(TagSchema).array())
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
    type({
      id: type('string').and(/^\d+$/),
      'service_parameters?': type({}).describe('JSON object with provisioning parameters'),
      'provider_control_parameters?': type({}).describe(
        'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
      ),
      'service_plan_id?': IDSchema,
    }),
  )
  .output(type({ 'task_id?': 'string' }))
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
  .output(ServicePlansCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
