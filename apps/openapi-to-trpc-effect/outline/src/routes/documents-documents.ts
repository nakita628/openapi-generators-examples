import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NavigationNodeSchema } from '../components'

const t = initTRPC.create()

export const documentsDocumentsRouter = t.router({
  postDocumentsDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(NavigationNodeSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
