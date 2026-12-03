import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, VendorSchema } from '../components'

const t = initTRPC.create()

export const vendorsRouter = t.router({
  getVendors: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ vendors: z.array(VendorSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ vendor: z.array(VendorSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
