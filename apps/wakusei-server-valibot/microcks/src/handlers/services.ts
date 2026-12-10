import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      id: v.string(),
      messages: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .output(v.union([ServiceSchema, ServiceViewSchema]))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      operationName: v.string(),
      dispatcher: v.optional(
        v.pipe(v.string(), v.description('Type of dispatcher to apply for this operation')),
      ),
      dispatcherRules: v.optional(
        v.pipe(v.string(), v.description('Rules of dispatcher for this operation')),
      ),
      defaultDelay: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Default delay in milliseconds to apply to mock responses on this operation',
          ),
        ),
      ),
      parameterConstraints: v.optional(
        v.pipe(
          v.array(ParameterConstraintSchema),
          v.description('Constraints that may apply to incoming parameters on this operation'),
        ),
      ),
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
    v.object({
      id: v.string(),
      createdOn: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Creation date of attached object'),
      ),
      lastUpdate: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Last update of attached object'),
      ),
      annotations: v.optional(
        v.pipe(v.record(v.string(), v.string()), v.description('Annotations of attached object')),
      ),
      labels: v.optional(
        v.pipe(v.record(v.string(), v.string()), v.description('Labels put on attached object')),
      ),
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
  .input(v.object({ queryMap: v.record(v.string(), v.string()) }))
  .output(v.array(ServiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
