import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AgentCreateRequestSchema,
  AgentCreatedSchema,
  AgentSchema,
  PaginatedAgentListSchema,
} from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  getAgentsAgents: t.procedure
    .input(
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          parent: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
    )
    .output(PaginatedAgentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentsAgents: t.procedure
    .input(AgentCreateRequestSchema)
    .output(AgentCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsAgentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentsAgentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentsAgentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentsAgentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
