import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeletedIssueTriggerResponseSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerPaginatedResultSchema,
  IssueTriggerSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTypeSchema,
  OperatorsSchema,
} from '../components'

export const getIssueTriggers = os
  .route({
    method: 'GET',
    path: '/issue-triggers',
    tags: ['Issue Triggers'],
    summary: 'Get issue triggers',
    successDescription: 'List of issue triggers',
  })
  .input(
    z.object({
      name: z
        .string()
        .max(255)
        .meta({ description: 'Filter by issue trigger name' })
        .exactOptional(),
      type: z
        .union([
          IssueTypeSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IssueTypeSchema),
          ),
        ])
        .exactOptional(),
      disabled_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Date when the issue trigger was disabled' })
        .exactOptional(),
      order_by: z
        .union([
          z.enum(['created_at', 'type']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created_at', 'type'])).length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(IssueTriggerPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssueTriggers = os
  .route({
    method: 'POST',
    path: '/issue-triggers',
    tags: ['Issue Triggers'],
    summary: 'Create an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(
    z.strictObject({
      type: IssueTypeSchema,
      configs: z
        .union([
          IssueTriggerDeliveryConfigsSchema,
          IssueTriggerTransformationConfigsSchema,
          IssueTriggerBackpressureConfigsSchema,
        ])
        .meta({ description: 'Configuration object for the specific issue type selected' })
        .exactOptional(),
      channels: IssueTriggerChannelsSchema,
      name: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'Optional unique name to use as reference when using the API' })
        .exactOptional(),
    }),
  )
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggers = os
  .route({
    method: 'PUT',
    path: '/issue-triggers',
    tags: ['Issue Triggers'],
    summary: 'Create or update an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(
    z.strictObject({
      type: IssueTypeSchema,
      configs: z
        .union([
          IssueTriggerDeliveryConfigsSchema,
          IssueTriggerTransformationConfigsSchema,
          IssueTriggerBackpressureConfigsSchema,
        ])
        .meta({ description: 'Configuration object for the specific issue type selected' })
        .exactOptional(),
      channels: IssueTriggerChannelsSchema,
      name: z
        .string()
        .max(255)
        .meta({ description: 'Required unique name to use as reference when using the API' }),
    }),
  )
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTriggersId = os
  .route({
    method: 'GET',
    path: '/issue-triggers/{id}',
    tags: ['Issue Triggers'],
    summary: 'Get a single issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggersId = os
  .route({
    method: 'PUT',
    path: '/issue-triggers/{id}',
    tags: ['Issue Triggers'],
    summary: 'Update an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Issue trigger ID' }),
      configs: z
        .union([
          IssueTriggerDeliveryConfigsSchema,
          IssueTriggerTransformationConfigsSchema,
          IssueTriggerBackpressureConfigsSchema,
        ])
        .meta({ description: 'Configuration object for the specific issue type selected' })
        .exactOptional(),
      channels: IssueTriggerChannelsSchema.exactOptional(),
      disabled_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Date when the issue trigger was disabled' })
        .exactOptional(),
      name: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'Optional unique name to use as reference when using the API' })
        .exactOptional(),
    }),
  )
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssueTriggersId = os
  .route({
    method: 'DELETE',
    path: '/issue-triggers/{id}',
    tags: ['Issue Triggers'],
    summary: 'Delete an issue trigger',
    successDescription: "An object with deleted issue trigger's id",
  })
  .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
  .output(DeletedIssueTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggersIdDisable = os
  .route({
    method: 'PUT',
    path: '/issue-triggers/{id}/disable',
    tags: ['Issue Triggers'],
    summary: 'Disable an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggersIdEnable = os
  .route({
    method: 'PUT',
    path: '/issue-triggers/{id}/enable',
    tags: ['Issue Triggers'],
    summary: 'Enable an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
