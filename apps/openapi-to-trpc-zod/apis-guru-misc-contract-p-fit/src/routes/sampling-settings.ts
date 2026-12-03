import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SamplingModelGetSchema } from '../components'

const t = initTRPC.create()

export const samplingSettingsRouter = t.router({
  getSamplingSettings: t.procedure.output(z.array(SamplingModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSamplingSettingsScope: t.procedure
    .input(z.object({ scope: z.string() }))
    .output(SamplingModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSamplingSettingsScope: t.procedure.input(z.object({ scope: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSamplingSettingsScope: t.procedure
    .input(
      z.object({
        scope: z.string(),
        auto_reject_FFR: z.int().exactOptional(),
        auto_submit_FFR: z.int().exactOptional(),
        second_pass_FFR: z.int().exactOptional(),
        second_pass_STP: z.int().exactOptional(),
      }),
    )
    .output(SamplingModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
