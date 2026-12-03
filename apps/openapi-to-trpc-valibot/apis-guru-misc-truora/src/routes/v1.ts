import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  postV1Behavior: t.procedure.output(BehaviourOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Checks: t.procedure
    .input(v.partial(v.object({ start_key: v.string(), report_id: v.string() })))
    .output(ChecksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Checks: t.procedure.output(CheckOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ChecksHealth: t.procedure
    .input(
      v.partial(
        v.object({
          country: v.string(),
          unixTimestampSeconds: v.string(),
          unixtimezoneOffsetSeconds: v.string(),
        }),
      ),
    )
    .output(v.array(DatabaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckId: t.procedure
    .input(v.object({ check_id: v.string() }))
    .output(CheckOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdDetails: t.procedure
    .input(
      v.object({
        check_id: v.string(),
        start_key: v.optional(v.string()),
        lang: v.optional(v.string()),
      }),
    )
    .output(CheckDetailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdPdf: t.procedure
    .input(v.object({ lang: v.optional(v.string()), check_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChecksCheckIdPdf: t.procedure.input(v.object({ check_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Config: t.procedure
    .input(v.partial(v.object({ start_key: v.string() })))
    .output(ScoreConfigsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Config: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Config: t.procedure.output(ScoreConfigOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1Config: t.procedure
    .input(
      v.object({
        type: v.string(),
        country: v.optional(v.picklist(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecks: t.procedure.output(ListContinuousChecksOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ContinuousChecks: t.procedure.output(ContinuousCheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ContinuousChecksContinuousCheckId: t.procedure
    .input(v.object({ continuous_check_id: v.number() }))
    .output(ContinuousCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContinuousChecksContinuousCheckId: t.procedure
    .input(v.object({ continuous_check_id: v.number() }))
    .output(ContinuousCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecksContinuousCheckIdHistory: t.procedure
    .input(v.object({ continuous_check_id: v.string() }))
    .output(GetContiuousCheckHistoryOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Hooks: t.procedure.output(HookOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Hooks: t.procedure.output(HookSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1HooksHookId: t.procedure.input(v.object({ hook_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1HooksHookId: t.procedure
    .input(v.object({ hook_id: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Reports: t.procedure
    .input(v.partial(v.object({ start_key: v.string(), username: v.string() })))
    .output(ReportsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Reports: t.procedure.output(ReportOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ReportsReportId: t.procedure
    .input(v.object({ report_id: v.string() }))
    .output(ReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReportsReportIdUpload: t.procedure
    .input(v.object({ report_id: v.string() }))
    .output(ReportOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
