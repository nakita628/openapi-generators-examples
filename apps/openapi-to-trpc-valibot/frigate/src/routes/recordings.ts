import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const recordingsRouter = t.router({
  getRecordingsStorage: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecordingsSummary: t.procedure
    .input(
      v.object({
        timezone: v.optional(v.string(), 'UTC'),
        cameras: v.optional(v.union([v.string(), v.null()]), 'all'),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordingsUnavailable: t.procedure
    .input(
      v.object({
        cameras: v.optional(v.string(), 'all'),
        before: v.optional(v.number()),
        after: v.optional(v.number()),
        scale: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 30),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecordingsStartStartEndEnd: t.procedure
    .input(
      v.object({
        start: v.pipe(v.number(), v.description('Start timestamp (unix)')),
        end: v.pipe(v.number(), v.description('End timestamp (unix)')),
        keep: v.optional(v.union([v.string(), v.null()])),
        cameras: v.optional(v.union([v.string(), v.null()]), 'all'),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
