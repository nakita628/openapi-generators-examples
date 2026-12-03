import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsInfoRouter = t.router({
  postDocumentsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            }),
          ),
          shareId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Unique identifier for a document share, a shareId may be used in place of a document UUID',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(DocumentSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
