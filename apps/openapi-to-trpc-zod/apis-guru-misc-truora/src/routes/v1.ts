import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({ start_key: z.string().exactOptional(), report_id: z.string().exactOptional() }),
    )
    .output(ChecksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Checks: t.procedure.output(CheckOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ChecksHealth: t.procedure
    .input(
      z.object({
        country: z.string().exactOptional(),
        unixTimestampSeconds: z.string().exactOptional(),
        unixtimezoneOffsetSeconds: z.string().exactOptional(),
      }),
    )
    .output(z.array(DatabaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckId: t.procedure
    .input(z.object({ check_id: z.string() }))
    .output(CheckOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdDetails: t.procedure
    .input(
      z.object({
        check_id: z.string(),
        start_key: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(CheckDetailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChecksCheckIdPdf: t.procedure
    .input(z.object({ lang: z.string().exactOptional(), check_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChecksCheckIdPdf: t.procedure.input(z.object({ check_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Config: t.procedure
    .input(z.object({ start_key: z.string().exactOptional() }))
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
      z.object({
        type: z.string(),
        country: z.enum(['BR', 'CL', 'CO', 'CR', 'EC', 'MX', 'PE', 'ALL']).exactOptional(),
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
    .input(z.object({ continuous_check_id: z.number() }))
    .output(ContinuousCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContinuousChecksContinuousCheckId: t.procedure
    .input(z.object({ continuous_check_id: z.number() }))
    .output(ContinuousCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContinuousChecksContinuousCheckIdHistory: t.procedure
    .input(z.object({ continuous_check_id: z.string() }))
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
  putV1HooksHookId: t.procedure.input(z.object({ hook_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1HooksHookId: t.procedure
    .input(z.object({ hook_id: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Reports: t.procedure
    .input(
      z.object({ start_key: z.string().exactOptional(), username: z.string().exactOptional() }),
    )
    .output(ReportsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Reports: t.procedure.output(ReportOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ReportsReportId: t.procedure
    .input(z.object({ report_id: z.string() }))
    .output(ReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReportsReportIdUpload: t.procedure
    .input(z.object({ report_id: z.string() }))
    .output(ReportOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
