import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MetaSchema,
  PaginatedMetaSchema,
  SimulationCreateSchema,
  SimulationEventSchema,
  SimulationRunIncludesSchema,
  SimulationRunSchema,
  SimulationSchema,
  SimulationsRunIncludeEnumSchema,
  StatusQuerySchema,
} from '../components'

export const getSimulations = os
  .route({
    method: 'GET',
    path: '/simulations',
    tags: ['Simulations'],
    summary: 'List simulations',
    description:
      'Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      id: v.optional(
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
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      notification_setting_id: v.optional(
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
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(StatusQuerySchema),
            ),
            ['active'],
          ),
        ),
      ),
    }),
  )
  .output(v.object({ data: v.array(SimulationSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulations = os
  .route({
    method: 'POST',
    path: '/simulations',
    tags: ['Simulations'],
    summary: 'Create a simulation',
    description:
      "Creates a new simulation for a notification setting (notification destination).\n\nsimulated webhook payloads with real data. The API key making the request needs read permissions:\n\n* For the entities you provided, or the request fails.\n* For related entities which aren't nested in the entities you provided, or static examples will be used instead.\n\nFor example, when creating a subscription renewal scenario simulation with an API key that has a `subscription.read` permission but not a `transaction.read` permission,\nthe request succeeds and the subscription data will be used in simulated payloads, but the related transaction data won't be used in payloads and falls back to a static example.\n\nIf you don't provide a `config.entities` object, simulated webhook payloads are populated with static examples.\n\nIf successful, your response includes a copy of the new simulation entity.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(SimulationCreateSchema)
  .output(v.object({ data: SimulationSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimulationsSimulationId = os
  .route({
    method: 'GET',
    path: '/simulations/{simulation_id}',
    tags: ['Simulations'],
    summary: 'Get a simulation',
    description: 'Returns a simulation using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(v.object({ simulation_id: v.string() }))
  .output(v.object({ data: SimulationSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSimulationsSimulationId = os
  .route({
    method: 'PATCH',
    path: '/simulations/{simulation_id}',
    tags: ['Simulations'],
    summary: 'Update a simulation',
    description:
      "Updates a simulation using its ID.\n\nFor scenario simulations, you can optionally include a `config.entities` object in the request body with entity IDs to populate\nsimulated webhook payloads with real data. The API key making the request needs read permissions:\n\n* For the entities you provided, or the request fails.\n* For related entities which aren't nested in the entities you provided, or static examples will be used instead.\n\nFor example, when updating a subscription renewal scenario simulation with an API key that has a `subscription.read` permission but not a `transaction.read` permission,\nthe request succeeds and the subscription data will be used in simulated payloads, but the related transaction data won't be used in payloads and falls back to a static example.\n\nIf you don't provide a `config.entities` object, simulated webhook payloads are populated with static examples.\n\nIf successful, your response includes a copy of the updated simulation entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(v.object({ simulation_id: v.string() }))
  .output(v.object({ data: SimulationSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimulationsSimulationIdRuns = os
  .route({
    method: 'GET',
    path: '/simulations/{simulation_id}/runs',
    tags: ['Simulation runs'],
    summary: 'List runs for a simulation',
    description:
      'Returns a paginated list of simulation runs. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).\n\nUse the `include` parameter to [include related entities](https://developer.paddle.com/api-reference/about/include-entities) in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      simulation_id: v.string(),
      id: v.optional(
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
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SimulationsRunIncludeEnumSchema),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
    }),
  )
  .output(v.object({ data: v.array(SimulationRunIncludesSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsSimulationIdRuns = os
  .route({
    method: 'POST',
    path: '/simulations/{simulation_id}/runs',
    tags: ['Simulation runs'],
    summary: 'Create a run for a simulation',
    description:
      'Creates a new simulation run for a simulation.\n\nIf successful, your response includes a copy of the new simulation run entity.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(v.object({ simulation_id: v.string() }))
  .output(v.object({ data: SimulationRunSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimulationsSimulationIdRunsSimulationRunId = os
  .route({
    method: 'GET',
    path: '/simulations/{simulation_id}/runs/{simulation_run_id}',
    tags: ['Simulation runs'],
    summary: 'Get a run for a simulation',
    description:
      'Returns a simulation run using its ID.\n\nUse the `include` parameter to include related entities in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      simulation_id: v.string(),
      simulation_run_id: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SimulationsRunIncludeEnumSchema),
        ),
      ),
    }),
  )
  .output(v.object({ data: SimulationRunIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimulationsSimulationIdRunsSimulationRunIdEvents = os
  .route({
    method: 'GET',
    path: '/simulations/{simulation_id}/runs/{simulation_run_id}/events',
    tags: ['Simulation run events'],
    summary: 'List events for a simulation run',
    description:
      'Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      simulation_id: v.string(),
      simulation_run_id: v.string(),
      id: v.optional(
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
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
    }),
  )
  .output(v.object({ data: v.array(SimulationEventSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId = os
  .route({
    method: 'GET',
    path: '/simulations/{simulation_id}/runs/{simulation_run_id}/events/{simulation_event_id}',
    tags: ['Simulation run events'],
    summary: 'Get an event for a simulation run',
    description: 'Returns a simulation event using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      simulation_id: v.string(),
      simulation_run_id: v.string(),
      simulation_event_id: v.string(),
    }),
  )
  .output(v.object({ data: SimulationEventSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay = os
  .route({
    method: 'POST',
    path: '/simulations/{simulation_id}/runs/{simulation_run_id}/events/{simulation_event_id}/replay',
    tags: ['Simulation run events'],
    summary: 'Replay an event for a simulation run',
    description:
      'Attempts to resend a simulation run log using its ID.\n\nPaddle creates a new simulation run log entity for the replay, related to the same simulation run.\n\nIf successful, your response includes the new simulation run log entity.',
    successStatus: 202,
    successDescription:
      'The request has been accepted for processing, but processing has not yet completed.',
  })
  .input(
    v.object({
      simulation_id: v.string(),
      simulation_run_id: v.string(),
      simulation_event_id: v.string(),
    }),
  )
  .output(v.object({ data: SimulationEventSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
