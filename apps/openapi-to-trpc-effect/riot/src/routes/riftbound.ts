import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RiftboundContentV1RiftboundContentDTOSchema } from '../components'

const t = initTRPC.create()

export const riftboundRouter = t.router({
  getRiftboundContentV1Contents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(RiftboundContentV1RiftboundContentDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
