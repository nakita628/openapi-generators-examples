import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrandRespSchema } from '../components'

const t = initTRPC.create()

export const getBrandsRouter = t.router({
  getGetBrands: t.procedure
    .input(z.object({ jwt: z.string() }))
    .output(BrandRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
