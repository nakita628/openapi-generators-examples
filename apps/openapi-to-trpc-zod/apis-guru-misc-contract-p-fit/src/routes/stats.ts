import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsUsage: t.procedure
    .input(
      z.object({
        inbox_id: z.string().exactOptional(),
        start_date: z.string().default('2023-01-31T13:36:39'),
        end_date: z.string().default('2023-03-02T13:36:39'),
        excel_output: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsInboxId: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        field_name: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsInboxIdAutomationBlockers: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.252495')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.252527')
          .exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .default('predicted')
          .exactOptional(),
        include_detail: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatsInboxIdBlueDots: t.procedure.input(z.object({ inbox_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatsInboxIdEvaluatedVersions: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.251355')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.251385')
          .exactOptional(),
        filter_versions: z.boolean().default(false).exactOptional(),
        last_one_only: z.boolean().default(true).exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsInboxIdProcessing: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.251761')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.251794')
          .exactOptional(),
        group_by: z.string().default('pages').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsInboxIdVolume: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.252098')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.252127')
          .exactOptional(),
        status: z.string().default('to_review').exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsScopeAccuracy: t.procedure
    .input(
      z.object({
        scope: z.string(),
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.250494')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.250527')
          .exactOptional(),
        stp_files_only: z.boolean().default(false).exactOptional(),
        stp_fields_only: z.boolean().default(false).exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
        filter_by: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsScopeStp: t.procedure
    .input(
      z.object({
        scope: z.string(),
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.250021')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.250091')
          .exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .default('predicted')
          .exactOptional(),
        filter_by: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
