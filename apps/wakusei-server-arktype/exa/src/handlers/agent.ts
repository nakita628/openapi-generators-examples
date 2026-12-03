import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AgentRunEventListSchema,
  AgentRunIdSchema,
  AgentRunListSchema,
  AgentRunSchema,
  CreateAgentRunRequestSchema,
  DeleteAgentRunResponseSchema,
} from '../components'

export const getAgentRuns = os
  .route({
    method: 'GET',
    path: '/agent/runs',
    tags: ['Agent'],
    summary: 'List runs',
    description: 'List Agent runs for your team, ordered from newest to oldest.',
    successDescription: 'Paginated Agent runs',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Number of results per page'),
      'cursor?': AgentRunIdSchema.describe(
        'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
      ),
    }),
  )
  .output(AgentRunListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRuns = os
  .route({
    method: 'POST',
    path: '/agent/runs',
    tags: ['Agent'],
    summary: 'Create a run',
    description:
      'Create an asynchronous Agent run. By default, the API returns the run object immediately. Set `Accept: text/event-stream` to stream run lifecycle events until the run reaches a terminal status.',
    successDescription: 'Agent run created',
  })
  .input(CreateAgentRunRequestSchema)
  .output(AgentRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunsId = os
  .route({
    method: 'GET',
    path: '/agent/runs/{id}',
    tags: ['Agent'],
    summary: 'Get a run',
    description: 'Retrieve a single Agent run by ID.',
    successDescription: 'Agent run',
  })
  .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
  .output(AgentRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgentRunsId = os
  .route({
    method: 'DELETE',
    path: '/agent/runs/{id}',
    tags: ['Agent'],
    summary: 'Delete a run',
    description: 'Delete a stored Agent run.',
    successDescription: 'Agent run deleted',
  })
  .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
  .output(DeleteAgentRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunsIdCancel = os
  .route({
    method: 'POST',
    path: '/agent/runs/{id}/cancel',
    tags: ['Agent'],
    summary: 'Cancel a run',
    description:
      'Cancel a queued or running Agent run immediately without returning any results. You are billed for usage accrued before cancellation. If the run has already reached a terminal status, the API returns the existing run.',
    successDescription: 'Agent run',
  })
  .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
  .output(AgentRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentRunsIdStop = os
  .route({
    method: 'POST',
    path: '/agent/runs/{id}/stop',
    tags: ['Agent'],
    summary: 'Stop a run',
    description:
      'Complete a running Agent run early, returning the results gathered so far. You are billed for usage accrued before the stop. Currently supported only for `ultra` effort runs. If the run has already reached a terminal status, the API returns the existing run.',
    successDescription: 'Agent run',
  })
  .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
  .output(AgentRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentRunsIdEvents = os
  .route({
    method: 'GET',
    path: '/agent/runs/{id}/events',
    tags: ['Agent'],
    summary: 'List run events',
    description:
      'List stored events for an Agent run. Set `Accept: text/event-stream` to replay stored events as server-sent events. Use `cursor` for JSON pagination or `Last-Event-ID` for SSE replay.',
    successDescription: 'Agent run events',
  })
  .input(
    type({
      id: AgentRunIdSchema.describe('Agent run ID.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Number of results per page'),
      'cursor?': type('string').describe(
        'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
      ),
    }),
  )
  .output(AgentRunEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
