import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      site_id: z.string(),
      account_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      state: z.string().exactOptional(),
      title: z.string().exactOptional(),
      branch: z.string().exactOptional(),
      result_branch: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AgentRunnerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunners = os
  .route({
    method: 'POST',
    path: '/agent_runners',
    tags: ['agentRunner'],
    summary: 'Start an agent run',
  })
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
      file_keys: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ agent_runner_id: z.string() }))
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
  .input(z.object({ agent_runner_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgentRunnersAgentRunnerId = os
  .route({
    method: 'PATCH',
    path: '/agent_runners/{agent_runner_id}',
    tags: ['agentRunner'],
    summary: 'Update an agent run',
  })
  .input(z.object({ agent_runner_id: z.string() }))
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
  .input(z.object({ agent_runner_id: z.string() }))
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
    z.object({
      agent_runner_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      strip_binary: z.stringbool().exactOptional(),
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
  .input(z.object({ agent_runner_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunnersAgentRunnerIdSessions = os
  .route({
    method: 'GET',
    path: '/agent_runners/{agent_runner_id}/sessions',
    tags: ['agentRunnerSession'],
    summary: "List an agent run's sessions",
  })
  .input(
    z.object({
      agent_runner_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      state: z.string().exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      order_by: z.enum(['asc', 'desc']).exactOptional(),
    }),
  )
  .output(z.array(AgentRunnerSessionSchema))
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
    z.object({
      agent_runner_id: z.string(),
      prompt: z.string().exactOptional(),
      agent: z.string().exactOptional(),
      model: z.string().exactOptional(),
      file_keys: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId = os
  .route({
    method: 'GET',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    tags: ['agentRunnerSession'],
    summary: 'Get an agent run session',
  })
  .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }))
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
  .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId = os
  .route({
    method: 'PATCH',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    tags: ['agentRunnerSession'],
    summary: 'Update an agent run session',
  })
  .input(
    z.object({
      agent_runner_id: z.string(),
      agent_runner_session_id: z.string(),
      is_published: z.stringbool().exactOptional(),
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
  .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
