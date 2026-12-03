import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'owner-id': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      'owner-slug': v.optional(v.string()),
      'owner-type': v.optional(v.picklist(['account', 'organization'])),
      'page-token': v.optional(v.string()),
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
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the context.'),
      ),
      name: v.pipe(v.string(), v.description('The user-defined name of the context.')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the context was created.'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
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
  .input(
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'page-token': v.optional(v.string()),
    }),
  )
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
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      env_var_name: v.string(),
      value: v.pipe(
        v.string(),
        v.description('The value of the environment variable'),
        v.metadata({ examples: ['some-secret-value'] }),
      ),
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
  .input(
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      env_var_name: v.string(),
    }),
  )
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
  .input(
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      restriction_type: v.optional(
        v.pipe(
          v.picklist(['project', 'expression', 'group']),
          v.description('Type of the restriction.'),
        ),
      ),
      restriction_value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
          ),
        ),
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
  .input(
    v.object({
      context_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      restriction_id: v.string(),
    }),
  )
  .output(RestrictionDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
