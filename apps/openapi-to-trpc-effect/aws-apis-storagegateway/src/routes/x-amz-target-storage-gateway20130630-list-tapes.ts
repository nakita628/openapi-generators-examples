import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTapesOutputSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTapes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          TapeARNs: Schema.optionalKey(TapeARNsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTapesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
