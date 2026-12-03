import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BoundCongressionalRecordSchema } from '../components'

const t = initTRPC.create()

export const boundCongressionalRecordRouter = t.router({
  getBoundCongressionalRecord: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYear: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        year: z.int(),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYearMonth: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        year: z.int(),
        month: z.int(),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoundCongressionalRecordYearMonthDay: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        year: z.int(),
        month: z.int(),
        day: z.int(),
      }),
    )
    .output(BoundCongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
