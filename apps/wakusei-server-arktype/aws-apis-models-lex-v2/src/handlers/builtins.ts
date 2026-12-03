import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      localeId: type('string'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(BuiltInIntentSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can specify ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of built-in intents.'),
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
    type({
      localeId: type('string'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(BuiltInSlotTypeSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can choose ascending or descending.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of built-in slot types.'),
    }),
  )
  .output(ListBuiltInSlotTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
