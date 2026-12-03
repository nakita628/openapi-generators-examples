import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

const t = initTRPC.create()

export const invitationRouter = t.router({
  postInvitationVendors: t.procedure
    .input(z.array(FileNeedsVendorSchema))
    .output(VendorInvitationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
