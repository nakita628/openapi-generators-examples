import { initTRPC, TRPCError } from '@trpc/server'
import { ListLicenseVersionsRequestSchema, ListLicenseVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseVersionsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseVersions: t.procedure
    .input(ListLicenseVersionsRequestSchema)
    .output(ListLicenseVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
