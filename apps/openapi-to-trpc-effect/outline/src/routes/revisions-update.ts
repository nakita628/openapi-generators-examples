import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RevisionSchema } from '../components'

const t = initTRPC.create()

export const revisionsUpdateRouter = t.router({
  postRevisionsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the revision.',
          }),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The name of the revision, or `null` to remove an existing name.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RevisionSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
