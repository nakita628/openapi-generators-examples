import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommitteeReportsNumberSchema,
  CommitteeReportsSchema,
  CommitteeReportsTextSchema,
} from '../components'

const t = initTRPC.create()

export const committeeReportRouter = t.router({
  getCommitteeReport: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        conference: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        conference: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongressReportType: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        reportType: z.enum(['hrpt', 'srpt', 'erpt']),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        conference: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongressReportTypeReportNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        reportType: z.enum(['hrpt', 'srpt', 'erpt']),
        reportNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(CommitteeReportsNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeReportCongressReportTypeReportNumberText: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        reportType: z.enum(['hrpt', 'srpt', 'erpt']),
        reportNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CommitteeReportsTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
