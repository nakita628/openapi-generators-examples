import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachmentSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'A new amount for the transaction.',
              jsonSchemaExamples: [225],
            }),
          ),
          category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The unique identifier of a new category for the transaction.',
              jsonSchemaExamples: [42],
            }),
          ),
          cheque_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new cheque number for the transaction.',
              jsonSchemaExamples: ['503113643691'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new date for the transaction.',
              jsonSchemaExamples: ['2018-02-27'],
            }),
          ),
          is_transfer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the transaction is a transfer or not.',
              jsonSchemaExamples: [false],
            }),
          ),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new comma-separated set of labels for the transaction.',
              jsonSchemaExamples: ['foo,bar,baz'],
            }),
          ),
          memo: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new memo for the transaction.',
              jsonSchemaExamples: ['Rent'],
            }),
          ),
          needs_review: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the transaction needs to be reviewed or not.',
              jsonSchemaExamples: [false],
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.annotate({ description: 'A new note for the transaction.' }),
          ),
          payee: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new payee for the transaction.',
              jsonSchemaExamples: ['Bill'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          attachment_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The unique identifier of the attachment.',
              jsonSchemaExamples: [1438154],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsTransactionIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.Number.check(Schema.isInt()),
          attachment_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
