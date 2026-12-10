import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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

export const getServicesId = os
  .route({ method: 'GET', path: '/services/{id}', tags: ['mock'], summary: 'Get Service' })
  .input(z.object({ id: z.string(), messages: z.stringbool().exactOptional() }))
  .output(z.xor([ServiceSchema, ServiceViewSchema]))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      operationName: z.string(),
      dispatcher: z
        .string()
        .meta({ description: 'Type of dispatcher to apply for this operation' })
        .exactOptional(),
      dispatcherRules: z
        .string()
        .meta({ description: 'Rules of dispatcher for this operation' })
        .exactOptional(),
      defaultDelay: z
        .int()
        .meta({
          description: 'Default delay in milliseconds to apply to mock responses on this operation',
        })
        .exactOptional(),
      parameterConstraints: z
        .array(ParameterConstraintSchema)
        .meta({
          description: 'Constraints that may apply to incoming parameters on this operation',
        })
        .exactOptional(),
    }),
  )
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
    z.object({
      id: z.string(),
      createdOn: z.int().meta({ description: 'Creation date of attached object' }),
      lastUpdate: z.int().meta({ description: 'Last update of attached object' }),
      annotations: z
        .record(z.string(), z.string())
        .meta({ description: 'Annotations of attached object' })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'Labels put on attached object' })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ queryMap: z.record(z.string(), z.string()) }))
  .output(z.array(ServiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
