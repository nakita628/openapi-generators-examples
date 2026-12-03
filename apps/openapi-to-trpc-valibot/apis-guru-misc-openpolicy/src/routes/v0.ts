import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  postV0DataPath: t.procedure
    .input(v.object({ path: v.string(), pretty: v.optional(v.boolean()) }))
    .output(
      v.intersect([
        _200ResultSchema,
        _200ProvenanceSchema,
        _200MetricsSchema,
        _200ExplanationsSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
