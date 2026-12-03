import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AttributeValueSchema,
  FilterAttributeValueSchema,
  GetPersonalizedRankingResponseSchema,
  GetRecommendationsResponseSchema,
  ItemIDSchema,
  PromotionSchema,
} from './components'

export const contract = {
  postPersonalizeRanking: oc
    .route({
      method: 'POST',
      path: '/personalize-ranking',
      description:
        '<p>Re-ranks a list of recommended items for the given user. The first item in the list is deemed the most likely item to be of interest to the user.</p> <note> <p>The solution backing the campaign must have been created using a recipe of type PERSONALIZED_RANKING.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        campaignArn: type('string')
          .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
          ),
        inputList: type(ItemIDSchema)
          .array()
          .describe(
            'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
          ),
        userId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The user for which you want the campaign to provide a personalized ranking.'),
        'context?': type({ '[string]': AttributeValueSchema }).describe(
          "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        ),
        'filterArn?': type('string')
          .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
          ),
        'filterValues?': type({ '[string]': FilterAttributeValueSchema }).describe(
          '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
        ),
      }),
    )
    .output(GetPersonalizedRankingResponseSchema),
  postRecommendations: oc
    .route({
      method: 'POST',
      path: '/recommendations',
      description:
        '<p>Returns a list of recommended items. For campaigns, the campaign\'s Amazon Resource Name (ARN) is required and the required user and item input depends on the recipe type used to create the solution backing the campaign as follows:</p> <ul> <li> <p>USER_PERSONALIZATION - <code>userId</code> required, <code>itemId</code> not used</p> </li> <li> <p>RELATED_ITEMS - <code>itemId</code> required, <code>userId</code> not used</p> </li> </ul> <note> <p>Campaigns that are backed by a solution created using a recipe of type PERSONALIZED_RANKING use the API.</p> </note> <p> For recommenders, the recommender\'s ARN is required and the required item and user input depends on the use case (domain-based recipe) backing the recommender. For information on use case requirements see <a href="https://docs.aws.amazon.com/personalize/latest/dg/domain-use-cases.html">Choosing recommender use cases</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'campaignArn?': type('string')
          .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
          ),
        'itemId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
          ),
        'userId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
          ),
        'numResults?': type('number.integer >= 0').describe(
          'The number of results to return. The default is 25. The maximum is 500.',
        ),
        'context?': type({ '[string]': AttributeValueSchema }).describe(
          "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        ),
        'filterArn?': type('string')
          .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
          ),
        'filterValues?': type({ '[string]': FilterAttributeValueSchema }).describe(
          '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
        ),
        'recommenderArn?': type('string')
          .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
          ),
        'promotions?': type(type(PromotionSchema).array())
          .and(type('unknown[] <= 1'))
          .describe(
            'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
          ),
      }),
    )
    .output(GetRecommendationsResponseSchema),
}
