import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttributeValueSchema,
  FilterAttributeValueSchema,
  GetPersonalizedRankingResponseSchema,
  ItemIDSchema,
} from '../components'

export const postPersonalizeRanking = os
  .route({
    method: 'POST',
    path: '/personalize-ranking',
    description:
      '<p>Re-ranks a list of recommended items for the given user. The first item in the list is deemed the most likely item to be of interest to the user.</p> <note> <p>The solution backing the campaign must have been created using a recipe of type PERSONALIZED_RANKING.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      campaignArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
        }),
      inputList: z
        .array(ItemIDSchema)
        .meta({
          description:
            'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
        }),
      userId: z
        .string()
        .max(256)
        .meta({
          description:
            'The user for which you want the campaign to provide a personalized ranking.',
        }),
      context: z
        .record(z.string(), AttributeValueSchema)
        .meta({
          description:
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        })
        .exactOptional(),
      filterArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
        })
        .exactOptional(),
      filterValues: z
        .record(z.string(), FilterAttributeValueSchema)
        .meta({
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(GetPersonalizedRankingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
