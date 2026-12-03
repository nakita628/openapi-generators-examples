import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const menusRouter = t.router({
  getMenus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Label: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Dossier banque'] }),
          ),
          MenuId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
          ),
          Pictogram: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['KPFJAPFJKA'] }),
          ),
          SubMenus: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Label: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Dossier banque'] }),
                ),
                MenuId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                ),
                Pictogram: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['KPFJAPFJKA'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMenusMenuIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          menuId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Report: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
