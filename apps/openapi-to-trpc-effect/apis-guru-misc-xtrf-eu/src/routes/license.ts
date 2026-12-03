import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLicenseResultSchema } from '../components'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicense: t.procedure.output(Schema.toStandardSchemaV1(GetLicenseResultSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicenseRefresh: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
