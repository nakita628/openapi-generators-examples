import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BuiltInIntentSortAttributeSchema,
  BuiltInSlotTypeSortAttributeSchema,
  ListBuiltInIntentsResponseSchema,
  ListBuiltInSlotTypesResponseSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const builtinsRouter = t.router({
  postBuiltinsLocalesLocaleIdIntents: t.procedure
    .input(
      v.object({
        localeId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        sortBy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attribute: v.intersect([
                  BuiltInIntentSortAttributeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute to use to sort the list of built-in intents.'),
                  ),
                ]),
                order: v.intersect([
                  SortOrderSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order to sort the list. You can specify ascending or descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies attributes for sorting a list of built-in intents.'),
          ),
        ),
      }),
    )
    .output(ListBuiltInIntentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuiltinsLocalesLocaleIdSlottypes: t.procedure
    .input(
      v.object({
        localeId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        sortBy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attribute: v.intersect([
                  BuiltInSlotTypeSortAttributeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute to use to sort the list of built-in intents.'),
                  ),
                ]),
                order: v.intersect([
                  SortOrderSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order to sort the list. You can choose ascending or descending.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies attributes for sorting a list of built-in slot types.'),
          ),
        ),
      }),
    )
    .output(ListBuiltInSlotTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
