import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartARaidResponseSchema } from '../components'

const t = initTRPC.create()

export const raidsRouter = t.router({
  postRaids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_broadcaster_id: Schema.optionalKey(Schema.String),
          to_broadcaster_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartARaidResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRaids: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
