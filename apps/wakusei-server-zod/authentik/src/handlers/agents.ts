import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parent: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      username: z
        .string()
        .regex(/^[\w.@+-]+$/)
        .min(1)
        .max(150)
        .meta({
          description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
        }),
      name: z.string().min(1).meta({ description: "User's display name." }),
      is_active: z
        .boolean()
        .meta({
          description:
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        })
        .exactOptional(),
      last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      email: z.email().max(254).exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
      expiring: z.boolean().exactOptional(),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      username: z
        .string()
        .regex(/^[\w.@+-]+$/)
        .min(1)
        .max(150)
        .meta({
          description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
        })
        .exactOptional(),
      name: z.string().min(1).meta({ description: "User's display name." }).exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description:
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        })
        .exactOptional(),
      last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      email: z.email().max(254).exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
      expiring: z.boolean().exactOptional(),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    }),
  )
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
