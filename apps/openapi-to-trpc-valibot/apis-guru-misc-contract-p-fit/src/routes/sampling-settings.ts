import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SamplingModelGetSchema } from '../components'

const t = initTRPC.create()

export const samplingSettingsRouter = t.router({
  getSamplingSettings: t.procedure.output(v.array(SamplingModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSamplingSettingsScope: t.procedure
    .input(v.object({ scope: v.string() }))
    .output(SamplingModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSamplingSettingsScope: t.procedure.input(v.object({ scope: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSamplingSettingsScope: t.procedure
    .input(
      v.object({
        scope: v.string(),
        auto_reject_FFR: v.optional(v.pipe(v.number(), v.integer())),
        auto_submit_FFR: v.optional(v.pipe(v.number(), v.integer())),
        second_pass_FFR: v.optional(v.pipe(v.number(), v.integer())),
        second_pass_STP: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SamplingModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
