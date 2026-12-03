import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BuiltInIntentSortAttributeSchema,
  BuiltInSlotTypeSortAttributeSchema,
  ListBuiltInIntentsResponseSchema,
  ListBuiltInSlotTypesResponseSchema,
  SortOrderSchema,
} from '../components'

export const postBuiltinsLocalesLocaleIdIntents = os
  .route({
    method: 'POST',
    path: '/builtins/locales/{localeId}/intents/',
    description:
      '<p>Gets a list of built-in intents provided by Amazon Lex that you can use in your bot. </p> <p>To use a built-in intent as a the base for your own intent, include the built-in intent signature in the <code>parentIntentSignature</code> parameter when you call the <code>CreateIntent</code> operation. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateIntent.html">CreateIntent</a>.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuiltinsLocalesLocaleIdSlottypes = os
  .route({
    method: 'POST',
    path: '/builtins/locales/{localeId}/slottypes/',
    description: 'Gets a list of built-in slot types that meet the specified criteria.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
