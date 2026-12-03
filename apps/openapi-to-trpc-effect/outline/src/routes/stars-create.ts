import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsCreateRouter = t.router({
  postStarsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
            }),
          ),
          collectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          index: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(StarSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
