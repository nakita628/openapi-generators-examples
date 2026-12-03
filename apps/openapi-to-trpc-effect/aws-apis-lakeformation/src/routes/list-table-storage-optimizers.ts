import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTableStorageOptimizersResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTableStorageOptimizersRouter = t.router({
  postListTableStorageOptimizers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          CatalogId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The Catalog ID of the table.' }),
          ),
          DatabaseName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Name of the database where the table is present.' }),
          TableName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Name of the table.' }),
          StorageOptimizerType: Schema.optionalKey(
            Schema.Literals(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL']).annotate({
              description:
                'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTableStorageOptimizersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
