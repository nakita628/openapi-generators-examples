import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LFTagValueSchema, UpdateLFTagResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateLFTagRouter = t.router({
  postUpdateLFTag: t.procedure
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
                'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            }),
          ),
          TagKey: Schema.String.check(
            Schema.isPattern(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description: 'The key-name for the LF-tag for which to add or delete values.',
          }),
          TagValuesToDelete: Schema.optionalKey(
            Schema.Array(LFTagValueSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(50))
              .annotate({ description: 'A list of LF-tag values to delete from the LF-tag.' }),
          ),
          TagValuesToAdd: Schema.optionalKey(
            Schema.Array(LFTagValueSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(50))
              .annotate({ description: 'A list of LF-tag values to add from the LF-tag.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLFTagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
