import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DailyCongressionalRecordArticlesSchema,
  DailyCongressionalRecordIssueSchema,
  DailyCongressionalRecordSchema,
} from '../components'

const t = initTRPC.create()

export const dailyCongressionalRecordRouter = t.router({
  getDailyCongressionalRecord: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DailyCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumber: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        volumeNumber: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DailyCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumberIssueNumber: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        volumeNumber: v.pipe(v.number(), v.integer()),
        issueNumber: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DailyCongressionalRecordIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDailyCongressionalRecordVolumeNumberIssueNumberArticles: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        volumeNumber: v.pipe(v.number(), v.integer()),
        issueNumber: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DailyCongressionalRecordArticlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
