import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

const t = initTRPC.create()

export const invitationRouter = t.router({
  postInvitationVendors: t.procedure
    .input(v.array(FileNeedsVendorSchema))
    .output(VendorInvitationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
