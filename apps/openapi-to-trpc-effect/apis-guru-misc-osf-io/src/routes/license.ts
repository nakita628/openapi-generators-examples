import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicenseLicenseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ license_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
