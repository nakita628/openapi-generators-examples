import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      projectId: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      environmentId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(EnvironmentWithCursorSchema))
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
  .input(z.object({ environmentId: z.string() }))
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
  .input(z.object({ environmentId: z.string() }))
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
    z.object({
      environmentId: z.string(),
      name: z.string().exactOptional(),
      networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
      protectedStatus: ProtectedStatusSchema.exactOptional(),
      ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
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
    z.object({
      environmentId: z.string(),
      resourceIds: z.array(
        z
          .string()
          .meta({
            description:
              'The ID of an env group, a service, a Postgres database, or a Redis instance',
          }),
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
    z.object({
      environmentId: z.string(),
      resourceIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .meta({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
