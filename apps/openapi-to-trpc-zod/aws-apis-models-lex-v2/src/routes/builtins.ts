import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BuiltInIntentSortAttributeSchema,
                z
                  .any()
                  .meta({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can specify ascending or descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of built-in intents.' })
          .exactOptional(),
      }),
    )
    .output(ListBuiltInIntentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuiltinsLocalesLocaleIdSlottypes: t.procedure
    .input(
      z.object({
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BuiltInSlotTypeSortAttributeSchema,
                z
                  .any()
                  .meta({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of built-in slot types.' })
          .exactOptional(),
      }),
    )
    .output(ListBuiltInSlotTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
