import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StorageOptimizerConfigSchema,
  UpdateTableStorageOptimizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateTableStorageOptimizerRouter = t.router({
  postUpdateTableStorageOptimizer: t.procedure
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
          ).annotate({
            description: 'Name of the table for which to enable the storage optimizer.',
          }),
          StorageOptimizerConfig: Schema.Record(
            Schema.String,
            StorageOptimizerConfigSchema,
          ).annotate({
            description: 'Name of the table for which to enable the storage optimizer.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTableStorageOptimizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
