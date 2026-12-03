import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NavigationNodeSchema } from '../components'

const t = initTRPC.create()

export const collectionsDocumentsRouter = t.router({
  postCollectionsDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the collection.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(NavigationNodeSchema).annotate({ jsonSchemaExamples: [[]] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
