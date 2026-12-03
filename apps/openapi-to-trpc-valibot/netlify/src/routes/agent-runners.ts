import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AgentRunnerSchema, AgentRunnerSessionSchema } from '../components'

const t = initTRPC.create()

export const agentRunnersRouter = t.router({
  getAgentRunners: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        account_id: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        state: v.optional(v.string()),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
        result_branch: v.optional(v.string()),
        user_id: v.optional(v.string()),
        from: v.optional(v.pipe(v.number(), v.integer())),
        to: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(AgentRunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunners: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        deploy_id: v.optional(v.string()),
        branch: v.optional(v.string()),
        prompt: v.optional(v.string()),
        agent: v.optional(v.string()),
        model: v.optional(v.string()),
        parent_agent_runner_id: v.optional(v.string()),
        dev_server_image: v.optional(v.string()),
        file_keys: v.optional(v.array(v.string())),
      }),
    )
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerId: t.procedure
    .input(v.object({ agent_runner_id: v.string() }))
    .output(AgentRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerId: t.procedure
    .input(v.object({ agent_runner_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerId: t.procedure
    .input(v.object({ agent_runner_id: v.string() }))
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdStop: t.procedure
    .input(v.object({ agent_runner_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdDiff: t.procedure
    .input(
      v.object({
        agent_runner_id: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        strip_binary: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdArchive: t.procedure
    .input(v.object({ agent_runner_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      v.object({
        agent_runner_id: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        state: v.optional(v.string()),
        from: v.optional(v.pipe(v.number(), v.integer())),
        to: v.optional(v.pipe(v.number(), v.integer())),
        order_by: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(v.array(AgentRunnerSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      v.object({
        agent_runner_id: v.string(),
        prompt: v.optional(v.string()),
        agent: v.optional(v.string()),
        model: v.optional(v.string()),
        file_keys: v.optional(v.array(v.string())),
        mode: v.optional(
          v.pipe(
            v.picklist(['normal', 'ask']),
            v.description(
              '`normal` (the default) changes code; `ask` answers questions without changing code.',
            ),
          ),
        ),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }))
    .output(AgentRunnerSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(
      v.object({
        agent_runner_id: v.string(),
        agent_runner_session_id: v.string(),
        is_published: v.optional(v.boolean()),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop: t.procedure
    .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers: t.procedure
    .input(
      v.object({
        agent_runner_id: v.string(),
        agent_runner_session_id: v.string(),
        refId: v.pipe(
          v.string(),
          v.description("Key of the pending interaction in the session's `interactions`."),
        ),
        response: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
            ),
          ),
        ),
        skipped: v.optional(
          v.pipe(v.boolean(), v.description('Skip the whole interaction instead of answering it.')),
        ),
        instruction: v.optional(
          v.pipe(v.string(), v.description('Instruction for the agent when skipping.')),
        ),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
