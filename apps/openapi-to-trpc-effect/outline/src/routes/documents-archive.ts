import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsArchiveRouter = t.router({
  postDocumentsArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            jsonSchemaExamples: ['hDYep1TPAM'],
          }),
          reason: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            ).annotate({
              description:
                'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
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
