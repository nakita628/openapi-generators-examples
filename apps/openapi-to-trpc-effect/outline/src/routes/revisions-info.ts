import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RevisionDetailSchema } from '../components'

const t = initTRPC.create()

export const revisionsInfoRouter = t.router({
  postRevisionsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the revision.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RevisionDetailSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
