import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BrandRespSchema } from '../components'

const t = initTRPC.create()

export const getBrandsRouter = t.router({
  getGetBrands: t.procedure
    .input(v.object({ jwt: v.string() }))
    .output(BrandRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
