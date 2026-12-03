import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const collectionsMoveRouter = t.router({
  postCollectionsMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the collection.',
          }),
          index: Schema.String.annotate({
            description:
              'The fractional index to move the collection to, used for ordering in the sidebar.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          data: Schema.optionalKey(
            Schema.Struct({
              index: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The fractional index the collection was moved to.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
