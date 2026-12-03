import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BehaviourOutputSchema,
  CheckDetailsOutputSchema,
  CheckOutputSchema,
  ChecksOutputSchema,
  ContinuousCheckSchema,
  DatabaseSchema,
  GetContiuousCheckHistoryOutputSchema,
  HookOutputSchema,
  HookSchema,
  ListContinuousChecksOutputSchema,
  ReportOutputSchema,
  ReportsOutputSchema,
  ScoreConfigOutputSchema,
  ScoreConfigsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Behavior: t.procedure
    .output(Schema.toStandardSchemaV1(BehaviourOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Checks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_key: Schema.optionalKey(Schema.String),
          report_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChecksOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Checks: t.procedure.output(Schema.toStandardSchemaV1(CheckOutputSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ChecksHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          unixTimestampSeconds: Schema.optionalKey(Schema.String),
          unixtimezoneOffsetSeconds: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DatabaseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CheckOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_id: Schema.String,
          start_key: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckDetailsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.optionalKey(Schema.String), check_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChecksCheckIdPdf: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ check_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Config: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ start_key: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ScoreConfigsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Config: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Config: t.procedure
    .output(Schema.toStandardSchemaV1(ScoreConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Config: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          country: Schema.optionalKey(
            Schema.Literals(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecks: t.procedure
    .output(Schema.toStandardSchemaV1(ListContinuousChecksOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContinuousChecks: t.procedure
    .output(Schema.toStandardSchemaV1(ContinuousCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecksContinuousCheckId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ continuous_check_id: Schema.Number })))
    .output(Schema.toStandardSchemaV1(ContinuousCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContinuousChecksContinuousCheckId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ continuous_check_id: Schema.Number })))
    .output(Schema.toStandardSchemaV1(ContinuousCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecksContinuousCheckIdHistory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ continuous_check_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetContiuousCheckHistoryOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Hooks: t.procedure.output(Schema.toStandardSchemaV1(HookOutputSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Hooks: t.procedure.output(Schema.toStandardSchemaV1(HookSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1HooksHookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1HooksHookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Reports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_key: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Reports: t.procedure.output(Schema.toStandardSchemaV1(ReportOutputSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ReportsReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReportsReportIdUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
