import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string').and(/^\d+$/) }))
  .output(ServiceOfferingNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
