import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListReceivedLicensesRequestSchema,
  ListReceivedLicensesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedLicensesRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedLicenses: t.procedure
    .input(ListReceivedLicensesRequestSchema)
    .output(ListReceivedLicensesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
