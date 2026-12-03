import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const documentsDeleteRouter = t.router({
  postDocumentsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            jsonSchemaExamples: ['hDYep1TPAM'],
          }),
          permanent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
              jsonSchemaExamples: [false],
            }),
          ),
          reason: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            ).annotate({
              description:
                'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
