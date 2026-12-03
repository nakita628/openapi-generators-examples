import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteObjectsOnCancelResponseSchema, VirtualObjectSchema } from '../components'

const t = initTRPC.create()

export const DeleteObjectsOnCancelRouter = t.router({
  postDeleteObjectsOnCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CatalogId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
            }),
          ),
          DatabaseName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The database that contains the governed table.' }),
          TableName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the governed table.' }),
          TransactionId: Schema.String.check(
            Schema.isPattern(/[\p{L}\p{N}\p{P}]*/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'ID of the transaction that the writes occur in.' }),
          Objects: Schema.Array(VirtualObjectSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteObjectsOnCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
