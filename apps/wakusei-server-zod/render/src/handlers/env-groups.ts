import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EnvGroupMetaSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupSchema,
  EnvVarSchema,
  SecretFileSchema,
} from '../components'

export const getEnvGroups = os
  .route({
    method: 'GET',
    path: '/env-groups',
    tags: ['Environment Groups'],
    summary: 'List environment groups',
    description:
      'List environment groups matching the provided filters. If no filters are provided, all environment groups are returned.\n',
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
  .output(z.array(EnvGroupMetaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvGroups = os
  .route({
    method: 'POST',
    path: '/env-groups',
    tags: ['Environment Groups'],
    summary: 'Create environment group',
    description: 'Create a new environment group.\n',
    successStatus: 201,
  })
  .input(EnvGroupPOSTInputSchema)
  .output(EnvGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvGroupsEnvGroupId = os
  .route({
    method: 'GET',
    path: '/env-groups/{envGroupId}',
    tags: ['Environment Groups'],
    summary: 'Retrieve environment group',
    description: 'Retrieve an environment group by ID.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ envGroupId: z.string() }))
  .output(EnvGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvGroupsEnvGroupId = os
  .route({
    method: 'DELETE',
    path: '/env-groups/{envGroupId}',
    tags: ['Environment Groups'],
    summary: 'Delete environment group',
    description:
      'Delete the environment group with the provided ID, including all environment variables and secret files it contains.',
    successStatus: 204,
    successDescription: 'environment group deleted',
  })
  .input(z.object({ envGroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnvGroupsEnvGroupId = os
  .route({
    method: 'PATCH',
    path: '/env-groups/{envGroupId}',
    tags: ['Environment Groups'],
    summary: 'Update environment group',
    description: 'Update the attributes of an environment group.',
    successDescription: 'Updated',
  })
  .input(z.object({ envGroupId: z.string(), name: z.string() }))
  .output(EnvGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvGroupsEnvGroupIdServicesServiceId = os
  .route({
    method: 'POST',
    path: '/env-groups/{envGroupId}/services/{serviceId}',
    tags: ['Environment Groups'],
    summary: 'Link service',
    description:
      'Link a particular service to a particular environment group.\n\nThe linked service will have access to the environment variables and secret files in the group.\n',
  })
  .input(z.object({ envGroupId: z.string(), serviceId: z.string() }))
  .output(EnvGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvGroupsEnvGroupIdServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/env-groups/{envGroupId}/services/{serviceId}',
    tags: ['Environment Groups'],
    summary: 'Unlink service',
    description:
      'Unlink a particular service from a particular environment group.\n\nThe service will lose access to the environment variables and secret files in the group.\n',
    successStatus: 204,
    successDescription: 'service unlinked from environment group',
  })
  .input(z.object({ envGroupId: z.string(), serviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvGroupsEnvGroupIdEnvVarsEnvVarKey = os
  .route({
    method: 'GET',
    path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Retrieve environment variable',
    description: 'Retrieve a particular environment variable in a particular environment group.\n',
  })
  .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
  .output(EnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnvGroupsEnvGroupIdEnvVarsEnvVarKey = os
  .route({
    method: 'PUT',
    path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Add or update environment variable',
    description:
      'Add or update a particular environment variable in a particular environment group.\n',
  })
  .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
  .output(EnvGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey = os
  .route({
    method: 'DELETE',
    path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Remove environment variable',
    description: 'Remove a particular environment variable from a particular environment group.\n',
    successStatus: 204,
    successDescription: 'environment variable removed from environment group',
  })
  .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvGroupsEnvGroupIdSecretFilesEnvVarKey = os
  .route({
    method: 'GET',
    path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Retrieve secret file',
    description: 'Retrieve a particular secret file in a particular environment group.\n',
  })
  .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
  .output(SecretFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnvGroupsEnvGroupIdSecretFilesEnvVarKey = os
  .route({
    method: 'PUT',
    path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Add or update secret file',
    description: 'Add or update a particular secret file in an particular environment group.\n',
  })
  .input(
    z.object({
      envGroupId: z.string(),
      envVarKey: z.string(),
      content: z.string().exactOptional(),
    }),
  )
  .output(EnvGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey = os
  .route({
    method: 'DELETE',
    path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Remove secret file',
    description: 'Remove a particular secret file from a particular environment group.\n',
    successStatus: 204,
    successDescription: 'secret file removed from environment group',
  })
  .input(z.object({ envGroupId: z.string(), envVarKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
