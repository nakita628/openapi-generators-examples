import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page' }),
          cursor: Schema.optionalKey(
            AgentRunIdSchema.annotate({
              description:
                'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRuns: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAgentRunRequestSchema))
    .output(Schema.toStandardSchemaV1(AgentRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAgentRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunsIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunEventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
