import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelYearDistRespSchema } from '../components'

const t = initTRPC.create()

export const modelYearDistRouter = t.router({
  getModelYearDist: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        modelName: v.string(),
        brandName: v.string(),
        regionName: v.optional(v.string(), 'REGION_STATE_CA'),
      }),
    )
    .output(ModelYearDistRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
