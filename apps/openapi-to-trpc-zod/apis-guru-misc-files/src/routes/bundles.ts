import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BundleEntitySchema } from '../components'

const t = initTRPC.create()

export const bundlesRouter = t.router({
  getBundles: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
      }),
    )
    .output(z.array(BundleEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundles: t.procedure.output(BundleEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBundlesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(BundleEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBundlesId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBundlesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(BundleEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundlesIdShare: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
