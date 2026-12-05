import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetadataSchema, RefgetServiceInfoSchema } from '../components'

const t = initTRPC.create()

export const sequenceRouter = t.router({
  getSequenceServiceInfo: t.procedure.output(RefgetServiceInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSequenceId: t.procedure
    .input(
      v.object({
        id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524'),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSequenceIdMetadata: t.procedure
    .input(v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
