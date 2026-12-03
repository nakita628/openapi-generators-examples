import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Number of results per page'),
        ),
        cursor: v.optional(
          v.pipe(
            AgentRunIdSchema,
            v.description(
              'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
            ),
          ),
        ),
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
    .input(v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) }))
    .output(AgentRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunsId: t.procedure
    .input(v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) }))
    .output(DeleteAgentRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdCancel: t.procedure
    .input(v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) }))
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdStop: t.procedure
    .input(v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) }))
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunsIdEvents: t.procedure
    .input(
      v.object({
        id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Number of results per page'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
            ),
          ),
        ),
      }),
    )
    .output(AgentRunEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
