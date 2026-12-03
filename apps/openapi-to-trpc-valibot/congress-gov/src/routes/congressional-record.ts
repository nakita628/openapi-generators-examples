import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CongressionalRecordSchema } from '../components'

const t = initTRPC.create()

export const congressionalRecordRouter = t.router({
  getCongressionalRecord: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        y: v.optional(v.pipe(v.number(), v.integer())),
        m: v.optional(v.pipe(v.number(), v.integer())),
        d: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
