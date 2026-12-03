import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContextCreatedSchema,
  ContextListSchema,
  ContextProjectRestrictionsListSchema,
  ContextSchema,
  DeleteContextResponseSchema,
  DeleteEnvVarSchema,
  EnvVarListSchema,
  RestrictionCreatedSchema,
  RestrictionDeletedSchema,
  UpdateEnvVarSchema,
} from '../components'

export const getContext = os
  .route({
    method: 'GET',
    path: '/context',
    tags: ['Context'],
    summary: 'List contexts',
    description: 'List all contexts for an owner.',
    successDescription: 'A paginated list of contexts',
  })
  .input(
    z.object({
      'owner-id': z.uuid().exactOptional(),
      'owner-slug': z.string().exactOptional(),
      'owner-type': z.enum(['account', 'organization']).exactOptional(),
      'page-token': z.string().exactOptional(),
    }),
  )
  .output(ContextListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContext = os
  .route({
    method: 'POST',
    path: '/context',
    tags: ['Context'],
    summary: 'Create a new context',
    description: 'Creates a new context in the specified organization.',
    successDescription: 'The new context',
  })
  .input(ContextCreatedSchema)
  .output(
    z.strictObject({
      id: z.uuid().meta({ description: 'The unique ID of the context.' }),
      name: z.string().meta({ description: 'The user-defined name of the context.' }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time the context was created.',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContextContextId = os
  .route({
    method: 'GET',
    path: '/context/{context_id}',
    tags: ['Context'],
    summary: 'Get a context',
    description: 'Returns basic information about a context.',
    successDescription: 'The context',
  })
  .input(z.object({ context_id: z.uuid() }))
  .output(ContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContextContextId = os
  .route({
    method: 'DELETE',
    path: '/context/{context_id}',
    tags: ['Context'],
    summary: 'Delete a context',
    description:
      'Delete a context by its ID. Will also delete all environment variables inside the context.',
    successDescription: 'A confirmation message',
  })
  .input(z.object({ context_id: z.uuid() }))
  .output(DeleteContextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContextContextIdEnvironmentVariable = os
  .route({
    method: 'GET',
    path: '/context/{context_id}/environment-variable',
    tags: ['Context'],
    summary: 'List environment variables',
    description:
      'List information about environment variables in a context, not including their values.',
    successDescription: 'A paginated list of environment variables',
  })
  .input(z.object({ context_id: z.uuid(), 'page-token': z.string().exactOptional() }))
  .output(EnvVarListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContextContextIdEnvironmentVariableEnvVarName = os
  .route({
    method: 'PUT',
    path: '/context/{context_id}/environment-variable/{env_var_name}',
    tags: ['Context'],
    summary: 'Add or update an environment variable',
    description:
      'Create or update an environment variable within a context. Returns information about the environment variable, not including its value.',
    successDescription: 'The new environment variable',
  })
  .input(
    z.object({
      context_id: z.uuid(),
      env_var_name: z.string(),
      value: z
        .string()
        .meta({
          description: 'The value of the environment variable',
          examples: ['some-secret-value'],
        }),
    }),
  )
  .output(UpdateEnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContextContextIdEnvironmentVariableEnvVarName = os
  .route({
    method: 'DELETE',
    path: '/context/{context_id}/environment-variable/{env_var_name}',
    tags: ['Context'],
    summary: 'Remove an environment variable',
    description: 'Delete an environment variable from a context.',
    successDescription: 'A confirmation message',
  })
  .input(z.object({ context_id: z.uuid(), env_var_name: z.string() }))
  .output(DeleteEnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContextContextIdRestrictions = os
  .route({
    method: 'GET',
    path: '/context/{context_id}/restrictions',
    tags: ['Context'],
    summary: 'Get context restrictions',
    description: 'Gets a list of project and expression restrictions associated with a context.',
    successDescription: 'Successful response.',
  })
  .input(z.object({ context_id: z.uuid() }))
  .output(ContextProjectRestrictionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContextContextIdRestrictions = os
  .route({
    method: 'POST',
    path: '/context/{context_id}/restrictions',
    tags: ['Context'],
    summary: 'Create context restriction',
    description: 'Creates project or expression restriction on a context.',
    successStatus: 201,
    successDescription: 'Successful response.',
  })
  .input(
    z.object({
      context_id: z.uuid(),
      restriction_type: z
        .enum(['project', 'expression', 'group'])
        .meta({ description: 'Type of the restriction.' })
        .exactOptional(),
      restriction_value: z
        .string()
        .meta({
          description:
            'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
        })
        .exactOptional(),
    }),
  )
  .output(RestrictionCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContextContextIdRestrictionsRestrictionId = os
  .route({
    method: 'DELETE',
    path: '/context/{context_id}/restrictions/{restriction_id}',
    tags: ['Context'],
    summary: 'Delete context restriction',
    description: 'Deletes a project, expression or group restriction from a context.',
    successDescription: 'Successful response.',
  })
  .input(z.object({ context_id: z.uuid(), restriction_id: z.string() }))
  .output(RestrictionDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
