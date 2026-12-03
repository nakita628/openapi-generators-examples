import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTableObjectsResponseSchema, WriteOperationSchema } from '../components'

const t = initTRPC.create()

export const UpdateTableObjectsRouter = t.router({
  postUpdateTableObjects: t.procedure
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
                'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
            }),
          ),
          DatabaseName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The database containing the governed table to update.' }),
          TableName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The governed table to update.' }),
          TransactionId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\p{L}\p{N}\p{P}]*/u),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The transaction at which to do the write.' }),
          ),
          WriteOperations: Schema.Array(WriteOperationSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTableObjectsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
