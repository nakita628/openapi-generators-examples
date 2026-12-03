import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.array(z.object({ name: z.string(), config: z.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsGetName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsUpdateName: t.procedure
    .input(z.object({ name: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigsUpdateName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsList: t.procedure.output(z.array(ConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAutoscalingEventsWorkerGroup: t.procedure
    .input(
      z.object({
        worker_group: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(AutoscalingEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsAutoscalingDiagnosticsWorkerGroup: t.procedure
    .input(z.object({ worker_group: z.string(), include_decisions: z.boolean().exactOptional() }))
    .output(AutoscalingDiagnosticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsAutoscalingRecordingWorkerGroup: t.procedure
    .input(z.object({ worker_group: z.string(), record: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsTestAutoscalingWorkerGroup: t.procedure
    .input(
      z.object({
        worker_group: z.string(),
        desired_workers: z.int().min(0),
        integration: z
          .object({
            type: z.enum(['script', 'kubernetes', 'dryrun']),
            path: z.string().exactOptional(),
            tag: z.string().exactOptional(),
          })
          .meta({
            description: "The integration to run, as in the worker group's autoscaling config",
          }),
      }),
    )
    .output(z.object({ job_id: z.string().nullable().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsNativeKubernetesAutoscalingHealthcheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAvailablePythonVersions: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAllWorkspaceDependencies: t.procedure
    .output(
      z.array(
        z.object({
          workspace_id: z.string(),
          name: z.string().exactOptional(),
          language: ScriptLangSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsListAllDedicatedWithDeps: t.procedure
    .output(
      z.array(
        z.object({
          workspace_id: z.string(),
          path: z.string(),
          language: ScriptLangSchema,
          workspace_dep_names: z.array(z.string()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
