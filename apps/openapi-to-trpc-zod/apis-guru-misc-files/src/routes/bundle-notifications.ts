import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BundleNotificationEntitySchema } from '../components'

const t = initTRPC.create()

export const bundleNotificationsRouter = t.router({
  getBundleNotifications: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        bundle_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(BundleNotificationEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundleNotifications: t.procedure.output(BundleNotificationEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBundleNotificationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(BundleNotificationEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBundleNotificationsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBundleNotificationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(BundleNotificationEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
