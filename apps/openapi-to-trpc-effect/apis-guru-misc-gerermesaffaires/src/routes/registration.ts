import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const registrationRouter = t.router({
  getRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Code: Schema.String.annotate({ jsonSchemaExamples: ['HFIHA'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Message: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Contacter Antoine Dupond'] }),
            ),
          }),
          Schema.Struct({
            url: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['https://www.google.com'] }),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OJFOA'] })),
          Secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [123456] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Private: Schema.optionalKey(
            Schema.Struct({
              FolderId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['POJFA987EA'] }),
              ),
              SpaceId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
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
