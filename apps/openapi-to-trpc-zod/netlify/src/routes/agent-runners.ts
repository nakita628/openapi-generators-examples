import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AgentRunnerSchema, AgentRunnerSessionSchema } from '../components'

const t = initTRPC.create()

export const agentRunnersRouter = t.router({
  getAgentRunners: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        account_id: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
        state: z.string().exactOptional(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        result_branch: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        from: z.int().exactOptional(),
        to: z.int().exactOptional(),
      }),
    )
    .output(z.array(AgentRunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunners: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        deploy_id: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        parent_agent_runner_id: z.string().exactOptional(),
        dev_server_image: z.string().exactOptional(),
        file_keys: z.array(z.string()).exactOptional(),
      }),
    )
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerId: t.procedure
    .input(z.object({ agent_runner_id: z.string() }))
    .output(AgentRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerId: t.procedure
    .input(z.object({ agent_runner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerId: t.procedure
    .input(z.object({ agent_runner_id: z.string() }))
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdStop: t.procedure
    .input(z.object({ agent_runner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdDiff: t.procedure
    .input(
      z.object({
        agent_runner_id: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
        strip_binary: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdArchive: t.procedure
    .input(z.object({ agent_runner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      z.object({
        agent_runner_id: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
        state: z.string().exactOptional(),
        from: z.int().exactOptional(),
        to: z.int().exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(AgentRunnerSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      z.object({
        agent_runner_id: z.string(),
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        file_keys: z.array(z.string()).exactOptional(),
        mode: z
          .enum(['normal', 'ask'])
          .meta({
            description:
              '`normal` (the default) changes code; `ask` answers questions without changing code.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }))
    .output(AgentRunnerSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(
      z.object({
        agent_runner_id: z.string(),
        agent_runner_session_id: z.string(),
        is_published: z.boolean().exactOptional(),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop: t.procedure
    .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers: t.procedure
    .input(
      z.object({
        agent_runner_id: z.string(),
        agent_runner_session_id: z.string(),
        refId: z
          .string()
          .meta({ description: "Key of the pending interaction in the session's `interactions`." }),
        response: z
          .array(z.any())
          .meta({
            description:
              "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
          })
          .exactOptional(),
        skipped: z
          .boolean()
          .meta({ description: 'Skip the whole interaction instead of answering it.' })
          .exactOptional(),
        instruction: z
          .string()
          .meta({ description: 'Instruction for the agent when skipping.' })
          .exactOptional(),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
