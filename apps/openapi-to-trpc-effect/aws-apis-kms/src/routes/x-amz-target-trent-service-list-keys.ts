import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceListKeysRouter = t.router({
  postXAmzTargetTrentServiceListKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListKeysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
