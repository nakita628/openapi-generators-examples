import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsCreateRouter = t.router({
  postPinsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({
            description:
              'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
          }),
          collectionId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
            }),
          ),
          index: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional fractional index to control the position of the pin.',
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
