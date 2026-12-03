import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AgentCreateRequestSchema,
  AgentCreatedSchema,
  AgentSchema,
  PaginatedAgentListSchema,
} from '../components'

export const getAgentsAgents = os
  .route({
    method: 'GET',
    path: '/agents/agents/',
    tags: ['agents'],
    description:
      'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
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
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(PaginatedAgentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentsAgents = os
  .route({
    method: 'POST',
    path: '/agents/agents/',
    tags: ['agents'],
    description:
      'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
    successStatus: 201,
  })
  .input(AgentCreateRequestSchema)
  .output(AgentCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentsAgentsId = os
  .route({
    method: 'GET',
    path: '/agents/agents/{id}/',
    tags: ['agents'],
    description:
      'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAgentsAgentsId = os
  .route({
    method: 'PUT',
    path: '/agents/agents/{id}/',
    tags: ['agents'],
    description:
      'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
        v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      ),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("User's display name.")),
      is_active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          ),
        ),
      ),
      last_login: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      attributes: v.optional(v.record(v.string(), v.any())),
      expiring: v.optional(v.boolean()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgentsAgentsId = os
  .route({
    method: 'DELETE',
    path: '/agents/agents/{id}/',
    tags: ['agents'],
    description:
      'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgentsAgentsId = os
  .route({
    method: 'PATCH',
    path: '/agents/agents/{id}/',
    tags: ['agents'],
    description:
      'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
          v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
        ),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("User's display name.")),
      ),
      is_active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          ),
        ),
      ),
      last_login: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      attributes: v.optional(v.record(v.string(), v.any())),
      expiring: v.optional(v.boolean()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
