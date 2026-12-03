import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListReceivedGrantsRequestSchema, ListReceivedGrantsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedGrantsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedGrants: t.procedure
    .input(Schema.toStandardSchemaV1(ListReceivedGrantsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListReceivedGrantsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
