import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListDistributedGrantsRequestSchema,
  ListDistributedGrantsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListDistributedGrantsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListDistributedGrants: t.procedure
    .input(Schema.toStandardSchemaV1(ListDistributedGrantsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListDistributedGrantsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
