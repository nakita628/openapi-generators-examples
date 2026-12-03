import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'target.id': Schema.String.annotate({
            description: 'ID of the order.',
            jsonSchemaExamples: ['1172452900788-01'],
          }),
          perPage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of notes per page. Maximum: 30.',
              jsonSchemaExamples: [20],
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of the page to be retrieved.',
              jsonSchemaExamples: [3],
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String.annotate({
            description: 'Note description. Maximum number of characters: 2000.',
            jsonSchemaExamples: ['Order ID in the marketplace is 786-09.'],
          }),
          domain: Schema.String.annotate({
            description: 'Note domain.',
            jsonSchemaExamples: ['oms'],
          }),
          target: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target ID.',
                jsonSchemaExamples: ['v964735bdev-01'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target type.',
                jsonSchemaExamples: ['order'],
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target URL.',
                jsonSchemaExamples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              }),
            ),
          }).annotate({ description: 'Target.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotesNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          noteId: Schema.String.annotate({
            description: "Note's ID.",
            jsonSchemaExamples: ['654321cba'],
          }),
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
