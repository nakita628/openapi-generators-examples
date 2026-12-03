import { initTRPC, TRPCError } from '@trpc/server'
import { ListLicensesRequestSchema, ListLicensesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicensesRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenses: t.procedure
    .input(ListLicensesRequestSchema)
    .output(ListLicensesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
