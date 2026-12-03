import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        campaignArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
          v.description(
            'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
          ),
        ),
        inputList: v.pipe(
          v.array(ItemIDSchema),
          v.description(
            'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
          ),
        ),
        userId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The user for which you want the campaign to provide a personalized ranking.',
          ),
        ),
        context: v.optional(
          v.pipe(
            v.record(v.string(), AttributeValueSchema),
            v.description(
              "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
            ),
          ),
        ),
        filterArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/),
              v.maxCodePoints(256),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
            ),
          ),
        ),
        filterValues: v.optional(
          v.pipe(
            v.record(v.string(), FilterAttributeValueSchema),
            v.description(
              '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
            ),
          ),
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
      v.partial(
        v.object({
          campaignArn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/),
              v.maxCodePoints(256),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
            ),
          ),
          itemId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
            ),
          ),
          userId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
            ),
          ),
          numResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'The number of results to return. The default is 25. The maximum is 500.',
            ),
          ),
          context: v.pipe(
            v.record(v.string(), AttributeValueSchema),
            v.description(
              "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
            ),
          ),
          filterArn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/),
              v.maxCodePoints(256),
            ),
            v.description(
              '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
            ),
          ),
          filterValues: v.pipe(
            v.record(v.string(), FilterAttributeValueSchema),
            v.description(
              '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
            ),
          ),
          recommenderArn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/),
              v.maxCodePoints(256),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
            ),
          ),
          promotions: v.pipe(
            v.pipe(v.array(PromotionSchema), v.maxLength(1)),
            v.description(
              'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
            ),
          ),
        }),
      ),
    )
    .output(GetRecommendationsResponseSchema),
}
