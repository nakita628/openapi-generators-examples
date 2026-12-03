import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsUpdateRouter = t.router({
  postPinsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the pin.',
          }),
          index: Schema.String.annotate({
            description: 'The fractional index to move the pin to.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(PinSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
