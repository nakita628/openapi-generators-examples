import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        CatalogItemId: v.pipe(
          v.string(),
          v.regex(/OR-[A-Z0-9]{7}/),
          v.minCodePoints(1),
          v.maxCodePoints(10),
        ),
      }),
    )
    .output(GetCatalogItemOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogItems: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('The maximum page size.'),
          ),
          ItemClassFilter: v.array(CatalogItemClassSchema),
          SupportedStorageFilter: v.array(SupportedStorageEnumSchema),
          EC2FamilyFilter: v.array(FamilySchema),
        }),
      ),
    )
    .output(ListCatalogItemsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
