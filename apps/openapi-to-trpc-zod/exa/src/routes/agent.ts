import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgentRunEventListSchema,
  AgentRunIdSchema,
  AgentRunListSchema,
  AgentRunSchema,
  CreateAgentRunRequestSchema,
  DeleteAgentRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const agentRouter = t.router({
  getAgentRuns: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        cursor: AgentRunIdSchema.meta({
          description:
            'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        }).exactOptional(),
      }),
    )
    .output(AgentRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRuns: t.procedure
    .input(CreateAgentRunRequestSchema)
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunsId: t.procedure
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(AgentRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunsId: t.procedure
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(DeleteAgentRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdCancel: t.procedure
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdStop: t.procedure
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunsIdEvents: t.procedure
    .input(
      z.object({
        id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentRunEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
