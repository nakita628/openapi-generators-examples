import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      site_id: type('string'),
      account_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'state?': type('string'),
      'title?': type('string'),
      'branch?': type('string'),
      'result_branch?': type('string'),
      'user_id?': type('string'),
      'from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AgentRunnerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunners = os
  .route({
    method: 'POST',
    path: '/agent_runners',
    tags: ['agentRunner'],
    summary: 'Start an agent run',
  })
  .input(
    type({
      site_id: type('string'),
      'deploy_id?': type('string'),
      'branch?': type('string'),
      'prompt?': type('string'),
      'agent?': type('string'),
      'model?': type('string'),
      'parent_agent_runner_id?': type('string'),
      'dev_server_image?': type('string'),
      'file_keys?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
  .input(type({ agent_runner_id: type('string') }))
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
  .input(type({ agent_runner_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgentRunnersAgentRunnerId = os
  .route({
    method: 'PATCH',
    path: '/agent_runners/{agent_runner_id}',
    tags: ['agentRunner'],
    summary: 'Update an agent run',
  })
  .input(type({ agent_runner_id: type('string') }))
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
  .input(type({ agent_runner_id: type('string') }))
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
    type({
      agent_runner_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'strip_binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ agent_runner_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunnersAgentRunnerIdSessions = os
  .route({
    method: 'GET',
    path: '/agent_runners/{agent_runner_id}/sessions',
    tags: ['agentRunnerSession'],
    summary: "List an agent run's sessions",
  })
  .input(
    type({
      agent_runner_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'state?': type('string'),
      'from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order_by?': type("'asc' | 'desc'"),
    }),
  )
  .output(type(AgentRunnerSessionSchema).array())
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
    type({
      agent_runner_id: type('string'),
      'prompt?': type('string'),
      'agent?': type('string'),
      'model?': type('string'),
      'file_keys?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'mode?': type("'normal' | 'ask'").describe(
        '`normal` (the default) changes code; `ask` answers questions without changing code.',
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
  .input(type({ agent_runner_id: type('string'), agent_runner_session_id: type('string') }))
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
  .input(type({ agent_runner_id: type('string'), agent_runner_session_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId = os
  .route({
    method: 'PATCH',
    path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
    tags: ['agentRunnerSession'],
    summary: 'Update an agent run session',
  })
  .input(
    type({
      agent_runner_id: type('string'),
      agent_runner_session_id: type('string'),
      'is_published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ agent_runner_id: type('string'), agent_runner_session_id: type('string') }))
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
    type({
      agent_runner_id: type('string'),
      agent_runner_session_id: type('string'),
      refId: type('string').describe(
        "Key of the pending interaction in the session's `interactions`.",
      ),
      'response?': type('unknown[]').describe(
        "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
      ),
      'skipped?': type('boolean').describe('Skip the whole interaction instead of answering it.'),
      'instruction?': type('string').describe('Instruction for the agent when skipping.'),
    }),
  )
  .output(AgentRunnerSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
