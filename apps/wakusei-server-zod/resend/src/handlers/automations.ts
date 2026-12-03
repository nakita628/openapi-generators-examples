import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      status: z.enum(['enabled', 'disabled']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ automation_id: z.uuid() }))
  .output(AutomationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsAutomationId = os
  .route({
    method: 'DELETE',
    path: '/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Delete an automation',
  })
  .input(z.object({ automation_id: z.uuid() }))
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
    z.object({
      automation_id: z.uuid(),
      name: z.string().min(1).meta({ description: 'The name of the automation.' }).exactOptional(),
      status: z
        .enum(['enabled', 'disabled'])
        .meta({ description: 'The status of the automation.' })
        .exactOptional(),
      steps: z
        .array(AutomationStepSchema)
        .min(1)
        .max(150)
        .meta({
          description:
            'The steps that compose the automation workflow. Must be provided together with `connections`.',
        })
        .exactOptional(),
      connections: z
        .array(AutomationConnectionSchema)
        .meta({
          description:
            'The connections between steps in the automation graph. Must be provided together with `steps`.',
        })
        .exactOptional(),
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
  .input(z.object({ automation_id: z.uuid() }))
  .output(DuplicateAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsAutomationIdStop = os
  .route({
    method: 'POST',
    path: '/automations/{automation_id}/stop',
    tags: ['Automations'],
    summary: 'Stop an automation',
  })
  .input(z.object({ automation_id: z.uuid() }))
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
    z.object({
      automation_id: z.uuid(),
      status: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ automation_id: z.uuid(), run_id: z.uuid() }))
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
  .input(z.object({ automation_id: z.uuid(), run_id: z.uuid() }))
  .output(CancelAutomationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
