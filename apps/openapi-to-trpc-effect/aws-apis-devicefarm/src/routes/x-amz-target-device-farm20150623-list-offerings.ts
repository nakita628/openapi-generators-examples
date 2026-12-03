import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListOfferingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListOfferingsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
