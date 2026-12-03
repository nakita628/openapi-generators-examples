import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CounterSchema,
  LabelsMapSchema,
  ParameterConstraintSchema,
  ServiceSchema,
  ServiceViewSchema,
} from '../components'

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    tags: ['mock'],
    summary: 'Get Services and APIs',
    successDescription: 'List of found Services',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesCount = os
  .route({
    method: 'GET',
    path: '/services/count',
    tags: ['mock'],
    summary: 'Get the Services counter',
    successDescription: 'Number of Services in datastore',
  })
  .output(CounterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesLabels = os
  .route({
    method: 'GET',
    path: '/services/labels',
    tags: ['mock'],
    summary: 'Get the already used labels for Services',
    successDescription:
      'Already used labels: keys are label Keys, values are array of label Values',
  })
  .output(LabelsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesSearch = os
  .route({
    method: 'GET',
    path: '/services/search',
    tags: ['mock'],
    summary: 'Search for Services and APIs',
    successDescription: 'List of found Services (filtered according search criteria)',
  })
  .input(type({ queryMap: type({ '[string]': 'string' }) }))
  .output(type(ServiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesId = os
  .route({ method: 'GET', path: '/services/{id}', tags: ['mock'], summary: 'Get Service' })
  .input(
    type({
      id: type('string'),
      'messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ServiceSchema).or(ServiceViewSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesId = os
  .route({
    method: 'DELETE',
    path: '/services/{id}',
    tags: ['mock'],
    summary: 'Delete Service',
    description: 'Delete a Service',
    successDescription: 'Service has been deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesIdMetadata = os
  .route({
    method: 'PUT',
    path: '/services/{id}/metadata',
    tags: ['mock'],
    summary: 'Update Service Metadata',
    successDescription: 'Service metadata has been updated',
  })
  .input(
    type({
      id: type('string'),
      'annotations?': type({ '[string]': 'string' }).describe('Annotations of attached object'),
      createdOn: type('number.integer').describe('Creation date of attached object'),
      'labels?': type({ '[string]': 'string' }).describe('Labels put on attached object'),
      lastUpdate: type('number.integer').describe('Last update of attached object'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesIdOperation = os
  .route({
    method: 'PUT',
    path: '/services/{id}/operation',
    tags: ['mock'],
    summary: 'Override Service Operation',
    successDescription: 'Operation has been updated',
  })
  .input(
    type({
      id: type('string'),
      operationName: type('string'),
      'defaultDelay?': type('number.integer').describe(
        'Default delay in milliseconds to apply to mock responses on this operation',
      ),
      'dispatcher?': type('string').describe('Type of dispatcher to apply for this operation'),
      'dispatcherRules?': type('string').describe('Rules of dispatcher for this operation'),
      'parameterConstraints?': type(ParameterConstraintSchema)
        .array()
        .describe('Constraints that may apply to incoming parameters on this operation'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
