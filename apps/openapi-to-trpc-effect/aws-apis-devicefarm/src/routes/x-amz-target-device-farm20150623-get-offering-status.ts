import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOfferingStatusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetOfferingStatusRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetOfferingStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetOfferingStatusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
