import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AgentRunnerSchema, AgentRunnerSessionSchema } from '../components'

const t = initTRPC.create()

export const agentRunnersRouter = t.router({
  getAgentRunners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          account_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          state: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          result_branch: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentRunnerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          deploy_id: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          prompt: Schema.optionalKey(Schema.String),
          agent: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          parent_agent_runner_id: Schema.optionalKey(Schema.String),
          dev_server_image: Schema.optionalKey(Schema.String),
          file_keys: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AgentRunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AgentRunnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdDiff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_runner_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          strip_binary: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_runner_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          state: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentRunnerSessionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_runner_id: Schema.String,
          prompt: Schema.optionalKey(Schema.String),
          agent: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          file_keys: Schema.optionalKey(Schema.Array(Schema.String)),
          mode: Schema.optionalKey(
            Schema.Literals(['normal', 'ask']).annotate({
              description:
                '`normal` (the default) changes code; `ask` answers questions without changing code.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunnerSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunnerSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_runner_id: Schema.String,
          agent_runner_session_id: Schema.String,
          is_published: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunnerSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_runner_id: Schema.String,
          agent_runner_session_id: Schema.String,
          refId: Schema.String.annotate({
            description: "Key of the pending interaction in the session's `interactions`.",
          }),
          response: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
            }),
          ),
          skipped: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Skip the whole interaction instead of answering it.',
            }),
          ),
          instruction: Schema.optionalKey(
            Schema.String.annotate({ description: 'Instruction for the agent when skipping.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunnerSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
