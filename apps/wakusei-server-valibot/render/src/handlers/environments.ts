import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      projectId: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      environmentId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(EnvironmentWithCursorSchema))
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
  .input(v.object({ environmentId: v.string() }))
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
  .input(v.object({ environmentId: v.string() }))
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
    v.object({
      environmentId: v.string(),
      name: v.optional(v.string()),
      networkIsolationEnabled: v.optional(NetworkIsolationEnabledSchema),
      protectedStatus: v.optional(ProtectedStatusSchema),
      ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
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
    v.object({
      environmentId: v.string(),
      resourceIds: v.array(
        v.pipe(
          v.string(),
          v.description(
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
          ),
        ),
      ),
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
    v.object({
      environmentId: v.string(),
      resourceIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'The ID of an env group, a service, a Postgres database, or a Redis instance',
            ),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
