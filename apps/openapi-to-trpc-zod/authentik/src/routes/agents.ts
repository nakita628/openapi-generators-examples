import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        parent: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.int() }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentsAgentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentsAgentsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAgentsAgentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
