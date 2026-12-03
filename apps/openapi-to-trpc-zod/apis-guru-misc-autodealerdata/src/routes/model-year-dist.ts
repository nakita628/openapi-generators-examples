import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelYearDistRespSchema } from '../components'

const t = initTRPC.create()

export const modelYearDistRouter = t.router({
  getModelYearDist: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        modelName: z.string(),
        brandName: z.string(),
        regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      }),
    )
    .output(ModelYearDistRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
