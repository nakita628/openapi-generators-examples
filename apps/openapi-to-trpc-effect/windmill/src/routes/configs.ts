import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ name: Schema.String, config: Schema.Unknown })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsGetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConfigsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsUpdateName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, body: Schema.Unknown })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigsUpdateName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ConfigSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsListAutoscalingEventsWorkerGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          worker_group: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AutoscalingEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsAutoscalingDiagnosticsWorkerGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          worker_group: Schema.String,
          include_decisions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutoscalingDiagnosticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsAutoscalingRecordingWorkerGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ worker_group: Schema.String, record: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigsTestAutoscalingWorkerGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          worker_group: Schema.String,
          desired_workers: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          integration: Schema.Struct({
            type: Schema.Literals(['script', 'kubernetes', 'dryrun']),
            path: Schema.optionalKey(Schema.String),
            tag: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "The integration to run, as in the worker group's autoscaling config",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ job_id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsNativeKubernetesAutoscalingHealthcheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigsListAvailablePythonVersions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsListAllWorkspaceDependencies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            workspace_id: Schema.String,
            name: Schema.optionalKey(Schema.String),
            language: ScriptLangSchema,
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigsListAllDedicatedWithDeps: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            workspace_id: Schema.String,
            path: Schema.String,
            language: ScriptLangSchema,
            workspace_dep_names: Schema.Array(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
