import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationSchema, VendorSchema } from '../components'

const t = initTRPC.create()

export const vendorsRouter = t.router({
  getVendors: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ vendors: v.array(VendorSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ vendor: v.array(VendorSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
