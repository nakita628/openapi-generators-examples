import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAddressRequestSchema, CreateAddressResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateAddressRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateAddress: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAddressResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
