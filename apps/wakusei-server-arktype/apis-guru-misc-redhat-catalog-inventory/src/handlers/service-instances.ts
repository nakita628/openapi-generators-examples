import { os } from '@orpc/server'
import { type } from 'arktype'
import { ServiceInstanceSchema, ServiceInstancesCollectionSchema } from '../components'

export const getServiceInstances = os
  .route({
    method: 'GET',
    path: '/service_instances',
    tags: ['ServiceInstance'],
    summary: 'List ServiceInstances',
    description: 'Returns an array of ServiceInstance objects',
    successDescription: 'ServiceInstances collection',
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
  .output(ServiceInstancesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceInstancesId = os
  .route({
    method: 'GET',
    path: '/service_instances/{id}',
    tags: ['ServiceInstance'],
    summary: 'Show an existing ServiceInstance',
    description: 'Returns a ServiceInstance object',
    successDescription: 'ServiceInstance info',
  })
  .input(type({ id: type('string').and(/^\d+$/) }))
  .output(ServiceInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
