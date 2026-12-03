import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AttributeValueSchema,
  FilterAttributeValueSchema,
  GetRecommendationsResponseSchema,
  PromotionSchema,
} from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  postRecommendations: t.procedure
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
    .output(GetRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
