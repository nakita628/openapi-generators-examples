import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ namespace: v.string(), kind: v.string(), name: v.string() }))
    .output(TemplateParameterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Actions: t.procedure.output(ListActionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Tasks: t.procedure
    .input(
      v.partial(
        v.object({
          createdBy: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          order: v.array(v.string()),
          status: v.array(v.string()),
        }),
      ),
    )
    .output(ListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Tasks: t.procedure
    .input(ScaffolderScaffoldOptionsSchema)
    .output(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskId: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(SerializedTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdCancel: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(v.partial(v.object({ status: TaskStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdRetry: t.procedure
    .input(v.object({ taskId: v.string(), secrets: v.optional(v.record(v.string(), v.string())) }))
    .output(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskIdEvents: t.procedure
    .input(v.object({ after: v.optional(v.pipe(v.number(), v.integer())), taskId: v.string() }))
    .output(v.array(SerializedTaskEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DryRun: t.procedure
    .input(
      v.object({
        template: v.object({}),
        values: JsonObjectSchema,
        secrets: v.optional(v.record(v.string(), v.string())),
        directoryContents: v.array(
          v.partial(v.object({ path: v.string(), base64Content: v.string() })),
        ),
      }),
    )
    .output(
      v.intersect([
        DryRunResultSchema,
        v.object({
          steps: v.array(
            v.pipe(
              v.looseObject({ id: v.string(), name: v.string(), action: v.string() }),
              v.check((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['id', 'name', 'action'].includes(key) || v.safeParse(v.any(), value).success,
                ),
              ),
            ),
          ),
          directoryContents: v.optional(
            v.array(
              v.object({
                path: v.string(),
                executable: v.optional(v.boolean()),
                base64Content: v.string(),
              }),
            ),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AutocompleteProviderResource: t.procedure
    .input(
      v.object({
        provider: v.string(),
        resource: v.string(),
        context: v.record(v.string(), v.string()),
        token: v.string(),
      }),
    )
    .output(
      v.object({ results: v.array(v.object({ title: v.optional(v.string()), id: v.string() })) }),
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
