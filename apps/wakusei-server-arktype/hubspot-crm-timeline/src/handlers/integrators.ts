import { os } from '@orpc/server'
import {
  AppEventOccurrenceSchema,
  AppEventResolutionResponseSchema,
  BatchInputAppEventOccurrenceSchema,
  BatchResponseAppEventOccurrenceSchema,
  ExternalAppEventResolutionRequestSchema,
} from '../components'

export const postIntegratorsTimeline202609Events = os
  .route({
    method: 'POST',
    path: '/integrators/timeline/2026-09/events',
    tags: ['Advanced'],
    summary: 'Send event data (single)',
    description: 'Send a single instance of event data to a specified event type.',
    successDescription:
      'App Event Occurrence was accepted and persisted successfully. Mirrored to UnifiedEvents async.',
  })
  .input(AppEventOccurrenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegratorsTimeline202609EventsBatch = os
  .route({
    method: 'POST',
    path: '/integrators/timeline/2026-09/events/batch',
    tags: ['Batch'],
    summary: 'Batch insert events',
    description:
      'Insert a batch of new App Event occurrences into the timeline. Each occurrence in the batch is immutable, and if an occurrence with the same ID already exists, the entire batch will be rejected. The batch can include occurrences from multiple event types, but all must belong to a single portal.',
    successDescription: 'successful operation',
  })
  .input(BatchInputAppEventOccurrenceSchema)
  .output(BatchResponseAppEventOccurrenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegratorsTimeline202609TypesProjects = os
  .route({
    method: 'POST',
    path: '/integrators/timeline/2026-09/types/projects',
    tags: ['Advanced'],
    summary: 'Resolve Event Type',
    description:
      'Resolve the fully qualified name (FQN) of an App Event Type using its developer coordinates, which include the project name and developer symbol. This endpoint is used for event types managed through Projects and does not support legacy or non-migrated event types.',
    successDescription: 'successful operation',
  })
  .input(ExternalAppEventResolutionRequestSchema)
  .output(AppEventResolutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
