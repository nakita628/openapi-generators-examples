import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

const t = initTRPC.create()

export const invitationRouter = t.router({
  postInvitationVendors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(FileNeedsVendorSchema)))
    .output(Schema.toStandardSchemaV1(VendorInvitationListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
