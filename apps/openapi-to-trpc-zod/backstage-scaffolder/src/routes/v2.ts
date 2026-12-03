import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DryRunResultSchema,
  JsonObjectSchema,
  ListActionsResponseSchema,
  ListTasksResponseSchema,
  ListTemplatingExtensionsResponseSchema,
  ScaffolderScaffoldOptionsSchema,
  SerializedTaskEventSchema,
  SerializedTaskSchema,
  TaskStatusSchema,
  TemplateParameterSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2TemplatesNamespaceKindNameParameterSchema: t.procedure
    .input(z.object({ namespace: z.string(), kind: z.string(), name: z.string() }))
    .output(TemplateParameterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Actions: t.procedure.output(ListActionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Tasks: t.procedure
    .input(
      z.object({
        createdBy: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order: z.array(z.string()).exactOptional(),
        status: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Tasks: t.procedure
    .input(ScaffolderScaffoldOptionsSchema)
    .output(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskId: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(SerializedTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdCancel: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(z.object({ status: TaskStatusSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdRetry: t.procedure
    .input(
      z.object({ taskId: z.string(), secrets: z.record(z.string(), z.string()).exactOptional() }),
    )
    .output(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskIdEvents: t.procedure
    .input(z.object({ after: z.int().exactOptional(), taskId: z.string() }))
    .output(z.array(SerializedTaskEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DryRun: t.procedure
    .input(
      z.object({
        template: z.object({}),
        values: JsonObjectSchema,
        secrets: z.record(z.string(), z.string()).exactOptional(),
        directoryContents: z.array(
          z.object({ path: z.string().exactOptional(), base64Content: z.string().exactOptional() }),
        ),
      }),
    )
    .output(
      z.intersection(
        DryRunResultSchema,
        z.object({
          steps: z.array(
            z
              .looseObject({ id: z.string(), name: z.string(), action: z.string() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    ['id', 'name', 'action'].includes(key) || z.any().safeParse(value).success,
                ),
              ),
          ),
          directoryContents: z
            .array(
              z.object({
                path: z.string(),
                executable: z.boolean().exactOptional(),
                base64Content: z.string(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AutocompleteProviderResource: t.procedure
    .input(
      z.object({
        provider: z.string(),
        resource: z.string(),
        context: z.record(z.string(), z.string()),
        token: z.string(),
      }),
    )
    .output(
      z.object({
        results: z.array(z.object({ title: z.string().exactOptional(), id: z.string() })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TemplatingExtensions: t.procedure
    .output(ListTemplatingExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
