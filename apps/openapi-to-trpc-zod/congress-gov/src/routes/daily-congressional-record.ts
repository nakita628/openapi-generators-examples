import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DailyCongressionalRecordArticlesSchema,
  DailyCongressionalRecordIssueSchema,
  DailyCongressionalRecordSchema,
} from '../components'

const t = initTRPC.create()

export const dailyCongressionalRecordRouter = t.router({
  getDailyCongressionalRecord: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(DailyCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumber: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        volumeNumber: z.int(),
      }),
    )
    .output(DailyCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumberIssueNumber: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        volumeNumber: z.int(),
        issueNumber: z.int(),
      }),
    )
    .output(DailyCongressionalRecordIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumberIssueNumberArticles: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        volumeNumber: z.int(),
        issueNumber: z.int(),
      }),
    )
    .output(DailyCongressionalRecordArticlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
