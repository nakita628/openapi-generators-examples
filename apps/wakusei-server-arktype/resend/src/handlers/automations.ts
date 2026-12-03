import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AutomationConnectionSchema,
  AutomationRunSchema,
  AutomationSchema,
  AutomationStepSchema,
  CancelAutomationRunResponseSchema,
  CreateAutomationRequestSchema,
  CreateAutomationResponseSchema,
  DeleteAutomationResponseSchema,
  DuplicateAutomationResponseSchema,
  ListAutomationRunsResponseSchema,
  ListAutomationsResponseSchema,
  PatchAutomationResponseSchema,
  StopAutomationResponseSchema,
} from '../components'

export const getAutomations = os
  .route({
    method: 'GET',
    path: '/automations',
    tags: ['Automations'],
    summary: 'Retrieve a list of automations',
  })
  .input(
    type({
      'status?': type("'enabled' | 'disabled'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListAutomationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomations = os
  .route({
    method: 'POST',
    path: '/automations',
    tags: ['Automations'],
    summary: 'Create an automation',
    successStatus: 201,
  })
  .input(CreateAutomationRequestSchema)
  .output(CreateAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsAutomationId = os
  .route({
    method: 'GET',
    path: '/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Retrieve a single automation',
  })
  .input(type({ automation_id: type('string.uuid') }))
  .output(AutomationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsAutomationId = os
  .route({
    method: 'DELETE',
    path: '/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Delete an automation',
  })
  .input(type({ automation_id: type('string.uuid') }))
  .output(DeleteAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAutomationsAutomationId = os
  .route({
    method: 'PATCH',
    path: '/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Update an automation',
  })
  .input(
    type({
      automation_id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The name of the automation.'),
      'status?': type("'enabled' | 'disabled'").describe('The status of the automation.'),
      'steps?': type(type(AutomationStepSchema).array())
        .and(type('1 <= unknown[] <= 150'))
        .describe(
          'The steps that compose the automation workflow. Must be provided together with `connections`.',
        ),
      'connections?': type(AutomationConnectionSchema)
        .array()
        .describe(
          'The connections between steps in the automation graph. Must be provided together with `steps`.',
        ),
    }),
  )
  .output(PatchAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsAutomationIdDuplicate = os
  .route({
    method: 'POST',
    path: '/automations/{automation_id}/duplicate',
    tags: ['Automations'],
    summary: 'Duplicate an automation',
    successStatus: 201,
  })
  .input(type({ automation_id: type('string.uuid') }))
  .output(DuplicateAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsAutomationIdStop = os
  .route({
    method: 'POST',
    path: '/automations/{automation_id}/stop',
    tags: ['Automations'],
    summary: 'Stop an automation',
  })
  .input(type({ automation_id: type('string.uuid') }))
  .output(StopAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsAutomationIdRuns = os
  .route({
    method: 'GET',
    path: '/automations/{automation_id}/runs',
    tags: ['Automations'],
    summary: 'Retrieve a list of automation runs',
  })
  .input(
    type({
      automation_id: type('string.uuid'),
      'status?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListAutomationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsAutomationIdRunsRunId = os
  .route({
    method: 'GET',
    path: '/automations/{automation_id}/runs/{run_id}',
    tags: ['Automations'],
    summary: 'Retrieve a single automation run',
  })
  .input(type({ automation_id: type('string.uuid'), run_id: type('string.uuid') }))
  .output(AutomationRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsAutomationIdRunsRunIdCancel = os
  .route({
    method: 'POST',
    path: '/automations/{automation_id}/runs/{run_id}/cancel',
    tags: ['Automations'],
    summary: 'Cancel an automation run',
    description:
      'Stops a running automation run. Steps that have not started yet are skipped. Returns 422 if the run has already finished.',
  })
  .input(type({ automation_id: type('string.uuid'), run_id: type('string.uuid') }))
  .output(CancelAutomationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
