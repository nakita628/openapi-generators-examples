import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const issueTriggersRouter = t.router({
  getIssueTriggers: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .max(255)
          .meta({ description: 'Filter by issue trigger name' })
          .exactOptional(),
        type: z.union([IssueTypeSchema, z.array(IssueTypeSchema)]).exactOptional(),
        disabled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Date when the issue trigger was disabled' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'type']),
            z.array(z.enum(['created_at', 'type'])).length(2),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(IssueTriggerPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTriggers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTriggersId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(IssueTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTriggersId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(DeletedIssueTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdDisable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdEnable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
