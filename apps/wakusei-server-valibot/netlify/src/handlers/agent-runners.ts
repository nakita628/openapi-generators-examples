import { os } from '@orpc/server'
import * as v from 'valibot'
import { AgentRunnerSchema, AgentRunnerSessionSchema } from '../components'

export const getAgentRunners = os
  .route({
    method: 'GET',
    path: '/agent_runners',
    tags: ['agentRunner'],
    summary: "List a site's agent runs",
    description:
      "Lists a site's agent runs, most recently active first. Archived runs are left out unless `state` is `archived`.",
  })
  .input(
    v.object({
      site_id: v.string(),
      account_id: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      state: v.optional(v.string()),
      title: v.optional(v.string()),
      branch: v.optional(v.string()),
      result_branch: v.optional(v.string()),
      user_id: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(AgentRunnerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunners = os
  .route({
    method: 'POST',
    path: '/agent_runners',
    tags: ['agentRunner'],
    summary: 'Start an agent run',
  })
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
      file_keys: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(AgentRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunnersAgentRunnerId = os
  .route({
    method: 'GET',
    path: '/agent_runners/{agent_runner_id}',
    tags: ['agentRunner'],
    summary: 'Get an agent run',
  })
  .input(v.object({ agent_runner_id: v.string() }))
  .output(AgentRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgentRunnersAgentRunnerId = os
  .route({
    method: 'DELETE',
    path: '/agent_runners/{agent_runner_id}',
    tags: ['hiddenAgentRunner'],
    summary: 'Stop an agent run (alias)',
    description: "Same as `POST /agent_runners/{agent_runner_id}/stop`. Doesn't delete the run.",
    successStatus: 202,
    successDescription:
      "Accepted. Same behavior as `stopAgentRunner`: the response has no body, the run's active sessions are set to `cancelled` before it returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.",
  })
  .input(v.object({ agent_runner_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgentRunnersAgentRunnerId = os
  .route({
    method: 'PATCH',
    path: '/agent_runners/{agent_runner_id}',
    tags: ['agentRunner'],
    summary: 'Update an agent run',
  })
  .input(v.object({ agent_runner_id: v.string() }))
  .output(AgentRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunnersAgentRunnerIdStop = os
  .route({
    method: 'POST',
    path: '/agent_runners/{agent_runner_id}/stop',
    tags: ['agentRunner'],
    summary: 'Stop an agent run',
    description: "Stops the run's active session. Stopping happens in the background.",
    successStatus: 202,
    successDescription:
      "Accepted. The response has no body. The run's active sessions are set to `cancelled` before this returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.",
  })
  .input(v.object({ agent_runner_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunnersAgentRunnerIdDiff = os
  .route({
    method: 'GET',
    path: '/agent_runners/{agent_runner_id}/diff',
    tags: ['agentRunner'],
    summary: "Get an agent run's diff",
    description:
      "Returns the run's changes as a unified diff. With `page`, returns that page of changed files and sets pagination headers.",
  })
  .input(
    v.object({
      agent_runner_id: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      strip_binary: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunnersAgentRunnerIdArchive = os
  .route({
    method: 'POST',
    path: '/agent_runners/{agent_runner_id}/archive',
    tags: ['agentRunner'],
    summary: 'Archive an agent run',
    successStatus: 202,
    successDescription:
      'Accepted. The response has no body. The archive is applied before this returns: `getAgentRunner` (`GET /agent_runners/{agent_runner_id}`) reports `state` as `archived`.',
  })
  .input(v.object({ agent_runner_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunnersAgentRunnerIdSessions = os
  .route({
    method: 'GET',
    path: '/agent_runners/{agent_runner_id}/sessions',
    tags: ['agentRunnerSession'],
    summary: "List an agent run's sessions",
  })
  .input(
    v.object({
      agent_runner_id: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      state: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      order_by: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(v.array(AgentRunnerSessionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunnersAgentRunnerIdSessions = os
  .route({
    method: 'POST',
    path: '/agent_runners/{agent_runner_id}/sessions',
    tags: ['agentRunnerSession'],
    summary: 'Start a follow-up agent run session',
    description: 'Starts a follow-up session on the run.',
  })
  .input(
    v.object({
      agent_runner_id: v.string(),
      prompt: v.optional(v.string()),
      agent: v.optional(v.string()),
      model: v.optional(v.string()),
      file_keys: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId = os
  .route({
    method: 'GET',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    tags: ['agentRunnerSession'],
    summary: 'Get an agent run session',
  })
  .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }))
  .output(AgentRunnerSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId = os
  .route({
    method: 'DELETE',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    tags: ['hiddenAgentRunner'],
    summary: 'Stop an agent run session (alias)',
    description:
      "Same as `POST /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/stop`. Doesn't delete the session.",
    successStatus: 202,
    successDescription:
      'Accepted. Same behavior as `stopAgentRunnerSession`: the response has no body, the session is set to `cancelled` before it returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.',
  })
  .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId = os
  .route({
    method: 'PATCH',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    tags: ['agentRunnerSession'],
    summary: 'Update an agent run session',
  })
  .input(
    v.object({
      agent_runner_id: v.string(),
      agent_runner_session_id: v.string(),
      is_published: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AgentRunnerSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop = os
  .route({
    method: 'POST',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/stop',
    tags: ['agentRunnerSession'],
    summary: 'Stop an agent run session',
    description: 'Stops the session. Stopping happens in the background.',
    successStatus: 202,
    successDescription:
      'Accepted. The response has no body. The session is set to `cancelled` before this returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.',
  })
  .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers = os
  .route({
    method: 'POST',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/answers',
    tags: ['agentRunnerSession'],
    summary: "Answer an agent run session's pending interaction",
    description:
      'Answers or skips a pending interaction and resumes the session. A session waiting on an interaction is in the `await_input` state.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
