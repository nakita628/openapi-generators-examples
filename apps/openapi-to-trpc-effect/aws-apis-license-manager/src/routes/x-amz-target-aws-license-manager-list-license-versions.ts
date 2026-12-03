import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListLicenseVersionsRequestSchema, ListLicenseVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseVersionsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseVersions: t.procedure
    .input(Schema.toStandardSchemaV1(ListLicenseVersionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLicenseVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
