import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CidrBlockAndDescriptionSchema,
  EnvironmentPOSTInputSchema,
  EnvironmentSchema,
  EnvironmentWithCursorSchema,
  NetworkIsolationEnabledSchema,
  ProtectedStatusSchema,
} from '../components'

export const getEnvironments = os
  .route({
    method: 'GET',
    path: '/environments',
    tags: ['Projects & Environments'],
    summary: 'List environments',
    description:
      "List a particular project's environments matching the provided filters. If no filters are provided, all environments are returned.\n",
    successDescription: 'Successful response',
  })
  .input(
    type({
      'name?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      projectId: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'environmentId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(EnvironmentWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvironments = os
  .route({
    method: 'POST',
    path: '/environments',
    tags: ['Projects & Environments'],
    summary: 'Create environment',
    description: 'Create a new environment belonging to the project with the provided ID.\n',
    successStatus: 201,
  })
  .input(EnvironmentPOSTInputSchema)
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/environments/{environmentId}',
    tags: ['Projects & Environments'],
    summary: 'Retrieve environment',
    description: 'Retrieve the environment with the provided ID.',
    successDescription: 'Successful response',
  })
  .input(type({ environmentId: type('string') }))
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvironmentsEnvironmentId = os
  .route({
    method: 'DELETE',
    path: '/environments/{environmentId}',
    tags: ['Projects & Environments'],
    summary: 'Delete environment',
    description:
      'Delete the environment with the provided ID.\n\nRequires the environment to be empty (i.e., it must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty environment, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the environment in the [Render Dashboard](https://dashboard.render.com).\n',
    successStatus: 204,
    successDescription: 'Environment deleted',
  })
  .input(type({ environmentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnvironmentsEnvironmentId = os
  .route({
    method: 'PATCH',
    path: '/environments/{environmentId}',
    tags: ['Projects & Environments'],
    summary: 'Update environment',
    description: 'Update the details of the environment with the provided ID.',
    successDescription: 'Updated',
  })
  .input(
    type({
      environmentId: type('string'),
      'name?': type('string'),
      'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
      'protectedStatus?': ProtectedStatusSchema,
      'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
    }),
  )
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvironmentsEnvironmentIdResources = os
  .route({
    method: 'POST',
    path: '/environments/{environmentId}/resources',
    tags: ['Projects & Environments'],
    summary: 'Add resources to environment',
    description: 'Add resources to the environment with the provided ID.\n',
    successStatus: 201,
  })
  .input(
    type({
      environmentId: type('string'),
      resourceIds: type(
        type('string').describe(
          'The ID of an env group, a service, a Postgres database, or a Redis instance',
        ),
      ).array(),
    }),
  )
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvironmentsEnvironmentIdResources = os
  .route({
    method: 'DELETE',
    path: '/environments/{environmentId}/resources',
    tags: ['Projects & Environments'],
    summary: 'Remove resources from environment',
    description: 'Remove resources from the environment with the provided ID.\n',
    successStatus: 204,
    successDescription: 'Resources removed from environment',
  })
  .input(
    type({
      environmentId: type('string'),
      resourceIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').describe(
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
          ),
        ).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
