import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsInfoRouter = t.router({
  postPinsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the pinned document.',
          }),
          collectionId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
            }),
          ),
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
