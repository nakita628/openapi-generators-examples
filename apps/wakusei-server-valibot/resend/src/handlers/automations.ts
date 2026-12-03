import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      status: v.optional(v.picklist(['enabled', 'disabled'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AutomationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsAutomationId = os
  .route({
    method: 'DELETE',
    path: '/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Delete an automation',
  })
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The name of the automation.'),
        ),
      ),
      status: v.optional(
        v.pipe(v.picklist(['enabled', 'disabled']), v.description('The status of the automation.')),
      ),
      steps: v.optional(
        v.pipe(
          v.pipe(v.array(AutomationStepSchema), v.minLength(1), v.maxLength(150)),
          v.description(
            'The steps that compose the automation workflow. Must be provided together with `connections`.',
          ),
        ),
      ),
      connections: v.optional(
        v.pipe(
          v.array(AutomationConnectionSchema),
          v.description(
            'The connections between steps in the automation graph. Must be provided together with `steps`.',
          ),
        ),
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
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DuplicateAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsAutomationIdStop = os
  .route({
    method: 'POST',
    path: '/automations/{automation_id}/stop',
    tags: ['Automations'],
    summary: 'Stop an automation',
  })
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(CancelAutomationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
