import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CatalogItemClassSchema,
  FamilySchema,
  GetCatalogItemOutputSchema,
  ListCatalogItemsOutputSchema,
  SupportedStorageEnumSchema,
} from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogItemCatalogItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CatalogItemId: Schema.String.check(
            Schema.isPattern(/OR-[A-Z0-9]{7}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCatalogItemOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\d+)##(\S+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The pagination token.' }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'The maximum page size.' }),
          ),
          ItemClassFilter: Schema.optionalKey(Schema.Array(CatalogItemClassSchema)),
          SupportedStorageFilter: Schema.optionalKey(Schema.Array(SupportedStorageEnumSchema)),
          EC2FamilyFilter: Schema.optionalKey(Schema.Array(FamilySchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCatalogItemsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
