import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BundleRegistrationEntitySchema } from '../components'

const t = initTRPC.create()

export const bundleRegistrationsRouter = t.router({
  getBundleRegistrations: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        bundle_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(BundleRegistrationEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
