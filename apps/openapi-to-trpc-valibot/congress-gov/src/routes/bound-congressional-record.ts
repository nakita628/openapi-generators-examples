import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BoundCongressionalRecordSchema } from '../components'

const t = initTRPC.create()

export const boundCongressionalRecordRouter = t.router({
  getBoundCongressionalRecord: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYear: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        year: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYearMonth: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        year: v.pipe(v.number(), v.integer()),
        month: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYearMonthDay: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        year: v.pipe(v.number(), v.integer()),
        month: v.pipe(v.number(), v.integer()),
        day: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
