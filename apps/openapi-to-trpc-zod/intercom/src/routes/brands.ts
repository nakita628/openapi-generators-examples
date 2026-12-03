import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrandListSchema, BrandSchema } from '../components'

const t = initTRPC.create()

export const brandsRouter = t.router({
  getBrands: t.procedure.output(BrandListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BrandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
