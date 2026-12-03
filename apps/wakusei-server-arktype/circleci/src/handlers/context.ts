import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'owner-id?': type('string.uuid'),
      'owner-slug?': type('string'),
      'owner-type?': type("'account' | 'organization'"),
      'page-token?': type('string'),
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
    type({
      id: type('string.uuid').describe('The unique ID of the context.'),
      name: type('string').describe('The user-defined name of the context.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the context was created.'),
      '+': 'reject',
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
  .input(type({ context_id: type('string.uuid') }))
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
  .input(type({ context_id: type('string.uuid') }))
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
  .input(type({ context_id: type('string.uuid'), 'page-token?': type('string') }))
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
    type({
      context_id: type('string.uuid'),
      env_var_name: type('string'),
      value: type('string').describe('The value of the environment variable'),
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
  .input(type({ context_id: type('string.uuid'), env_var_name: type('string') }))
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
  .input(type({ context_id: type('string.uuid') }))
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
    type({
      context_id: type('string.uuid'),
      'restriction_type?': type("'project' | 'expression' | 'group'").describe(
        'Type of the restriction.',
      ),
      'restriction_value?': type('string').describe(
        'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
      ),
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
  .input(type({ context_id: type('string.uuid'), restriction_id: type('string') }))
  .output(RestrictionDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
