import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IDSchema, TaskSchema, TasksCollectionSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    )
    .output(TasksCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      }),
    )
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
        archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        completed_at: z.iso.datetime({ offset: true }).exactOptional(),
        input: z
          .object({})
          .meta({ examples: ['Task payload input content'], readOnly: true })
          .exactOptional(),
        output: z
          .object({})
          .meta({ examples: ['Result of Task Execution'] })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Order Service Plan'] })
          .exactOptional(),
        source_id: IDSchema.exactOptional(),
        state: z
          .enum(['pending', 'queued', 'running', 'timedout', 'completed'])
          .meta({ examples: ['running'] })
          .exactOptional(),
        status: z
          .enum(['ok', 'warn', 'unchanged', 'error'])
          .meta({ examples: ['error'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['CloudConnectorTask'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['received message starting inventory collection'] })
          .exactOptional(),
        controller_message_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        child_task_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        target_source_ref: z.string().exactOptional(),
        target_type: z.string().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        owner: z
          .string()
          .meta({ examples: ['jdoe'], readOnly: true })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
