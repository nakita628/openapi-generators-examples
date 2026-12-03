import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AutoscalingDiagnosticsSchema,
  AutoscalingEventSchema,
  ConfigSchema,
  ConfigsSchema,
  ScriptLangSchema,
} from '../components'

const t = initTRPC.create()

export const configsRouter = t.router({
  getConfigsListWorkerGroups: t.procedure
    .output(v.array(v.object({ name: v.string(), config: v.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsGetName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsUpdateName: t.procedure
    .input(v.object({ name: v.string(), body: v.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigsUpdateName: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsList: t.procedure.output(v.array(ConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAutoscalingEventsWorkerGroup: t.procedure
    .input(
      v.object({
        worker_group: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(AutoscalingEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsAutoscalingDiagnosticsWorkerGroup: t.procedure
    .input(v.object({ worker_group: v.string(), include_decisions: v.optional(v.boolean()) }))
    .output(AutoscalingDiagnosticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsAutoscalingRecordingWorkerGroup: t.procedure
    .input(v.object({ worker_group: v.string(), record: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsTestAutoscalingWorkerGroup: t.procedure
    .input(
      v.object({
        worker_group: v.string(),
        desired_workers: v.pipe(v.number(), v.integer(), v.minValue(0)),
        integration: v.pipe(
          v.object({
            type: v.picklist(['script', 'kubernetes', 'dryrun']),
            path: v.optional(v.string()),
            tag: v.optional(v.string()),
          }),
          v.description("The integration to run, as in the worker group's autoscaling config"),
        ),
      }),
    )
    .output(v.partial(v.object({ job_id: v.nullable(v.string()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsNativeKubernetesAutoscalingHealthcheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAvailablePythonVersions: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAllWorkspaceDependencies: t.procedure
    .output(
      v.array(
        v.object({
          workspace_id: v.string(),
          name: v.optional(v.string()),
          language: ScriptLangSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsListAllDedicatedWithDeps: t.procedure
    .output(
      v.array(
        v.object({
          workspace_id: v.string(),
          path: v.string(),
          language: ScriptLangSchema,
          workspace_dep_names: v.array(v.string()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
