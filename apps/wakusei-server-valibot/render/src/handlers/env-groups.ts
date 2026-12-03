import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(EnvGroupMetaSchema))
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
  .input(v.object({ envGroupId: v.string() }))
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
  .input(v.object({ envGroupId: v.string() }))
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
  .input(v.object({ envGroupId: v.string(), name: v.string() }))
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
  .input(v.object({ envGroupId: v.string(), serviceId: v.string() }))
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
  .input(v.object({ envGroupId: v.string(), serviceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvGroupsEnvGroupIdEnvVarsEnvVarKey = os
  .route({
    method: 'GET',
    path: '/env-groups/{envGroupId}/env-vars/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Retrieve environment variable',
    description: 'Retrieve a particular environment variable in a particular environment group.\n',
  })
  .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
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
  .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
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
  .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvGroupsEnvGroupIdSecretFilesEnvVarKey = os
  .route({
    method: 'GET',
    path: '/env-groups/{envGroupId}/secret-files/{envVarKey}',
    tags: ['Environment Groups'],
    summary: 'Retrieve secret file',
    description: 'Retrieve a particular secret file in a particular environment group.\n',
  })
  .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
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
    v.object({ envGroupId: v.string(), envVarKey: v.string(), content: v.optional(v.string()) }),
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
  .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
