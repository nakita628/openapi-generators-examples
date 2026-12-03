import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TopModelRespSchema } from '../components'

const t = initTRPC.create()

export const topModelsRouter = t.router({
  getTopModels: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      }),
    )
    .output(TopModelRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
