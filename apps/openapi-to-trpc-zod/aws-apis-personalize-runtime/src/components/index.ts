import * as z from 'zod'

export const ItemIDSchema = z.string().max(256)

export type ItemIDSchema = z.infer<typeof ItemIDSchema>

export const ScoreSchema = z.number()

export type ScoreSchema = z.infer<typeof ScoreSchema>

export const NameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .min(1)
  .max(63)

export type NameSchema = z.infer<typeof NameSchema>

export const PredictedItemSchema = z
  .object({
    itemId: z
      .intersection(ItemIDSchema, z.any().meta({ description: 'The recommended item ID.' }))
      .exactOptional(),
    score: z
      .intersection(
        ScoreSchema,
        z
          .any()
          .meta({
            description:
              "A numeric representation of the model's certainty that the item will be the next user selection. For more information on scoring logic, see <a>how-scores-work</a>.",
          }),
      )
      .exactOptional(),
    promotionName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({ description: 'The name of the promotion that included the predicted item.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that identifies an item.</p> <p>The and APIs return a list of <code>PredictedItem</code>s.</p>',
  })

export type PredictedItemSchema = z.infer<typeof PredictedItemSchema>

export const ItemListSchema = z.array(PredictedItemSchema)

export type ItemListSchema = z.infer<typeof ItemListSchema>

export const RecommendationIDSchema = z.string()

export type RecommendationIDSchema = z.infer<typeof RecommendationIDSchema>

export const GetPersonalizedRankingResponseSchema = z.object({
  personalizedRanking: z
    .intersection(
      ItemListSchema,
      z
        .any()
        .meta({
          description:
            'A list of items in order of most likely interest to the user. The maximum is 500.',
        }),
    )
    .exactOptional(),
  recommendationId: z
    .intersection(
      RecommendationIDSchema,
      z.any().meta({ description: 'The ID of the recommendation.' }),
    )
    .exactOptional(),
})

export type GetPersonalizedRankingResponseSchema = z.infer<
  typeof GetPersonalizedRankingResponseSchema
>

export const AttributeValueSchema = z.string().max(1000)

export type AttributeValueSchema = z.infer<typeof AttributeValueSchema>

export const FilterAttributeValueSchema = z.string().max(1000)

export type FilterAttributeValueSchema = z.infer<typeof FilterAttributeValueSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputExceptionSchema = z.infer<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const GetRecommendationsResponseSchema = z.object({
  itemList: z
    .intersection(
      ItemListSchema,
      z
        .any()
        .meta({
          description:
            'A list of recommendations sorted in descending order by prediction score. There can be a maximum of 500 items in the list.',
        }),
    )
    .exactOptional(),
  recommendationId: z
    .intersection(
      RecommendationIDSchema,
      z.any().meta({ description: 'The ID of the recommendation.' }),
    )
    .exactOptional(),
})

export type GetRecommendationsResponseSchema = z.infer<typeof GetRecommendationsResponseSchema>

export const PercentPromotedItemsSchema = z.int().min(1).max(100)

export type PercentPromotedItemsSchema = z.infer<typeof PercentPromotedItemsSchema>

export const ArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
  .max(256)

export type ArnSchema = z.infer<typeof ArnSchema>

export const FilterValuesSchema = z.record(z.string(), FilterAttributeValueSchema)

export type FilterValuesSchema = z.infer<typeof FilterValuesSchema>

export const PromotionSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the promotion.' }))
      .exactOptional(),
    percentPromotedItems: z
      .intersection(
        PercentPromotedItemsSchema,
        z
          .any()
          .meta({ description: 'The percentage of recommended items to apply the promotion to.' }),
      )
      .exactOptional(),
    filterArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the filter used by the promotion. This filter defines the criteria for promoted items. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/promoting-items.html#promotion-filters">Promotion filters</a>.',
          }),
      )
      .exactOptional(),
    filterValues: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The values to use when promoting items. For each placeholder parameter in your promotion\'s filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>. In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information on creating filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information on a promotion. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
  })

export type PromotionSchema = z.infer<typeof PromotionSchema>

export const AttributeNameSchema = z
  .string()
  .regex(/[A-Za-z\d_]+/)
  .max(150)

export type AttributeNameSchema = z.infer<typeof AttributeNameSchema>

export const ContextSchema = z.record(z.string(), AttributeValueSchema)

export type ContextSchema = z.infer<typeof ContextSchema>

export const FilterAttributeNameSchema = z
  .string()
  .regex(/[A-Za-z0-9_]+/)
  .max(50)

export type FilterAttributeNameSchema = z.infer<typeof FilterAttributeNameSchema>

export const InputListSchema = z.array(ItemIDSchema)

export type InputListSchema = z.infer<typeof InputListSchema>

export const UserIDSchema = z.string().max(256)

export type UserIDSchema = z.infer<typeof UserIDSchema>

export const GetPersonalizedRankingRequestSchema = z.object({
  campaignArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
      }),
  ),
  inputList: z.intersection(
    InputListSchema,
    z
      .any()
      .meta({
        description:
          'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
      }),
  ),
  userId: z.intersection(
    UserIDSchema,
    z
      .any()
      .meta({
        description: 'The user for which you want the campaign to provide a personalized ranking.',
      }),
  ),
  context: z
    .intersection(
      ContextSchema,
      z
        .any()
        .meta({
          description:
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        }),
    )
    .exactOptional(),
  filterArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
        }),
    )
    .exactOptional(),
  filterValues: z
    .intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type GetPersonalizedRankingRequestSchema = z.infer<
  typeof GetPersonalizedRankingRequestSchema
>

export const NumResultsSchema = z.int().min(0)

export type NumResultsSchema = z.infer<typeof NumResultsSchema>

export const PromotionListSchema = z.array(PromotionSchema).max(1)

export type PromotionListSchema = z.infer<typeof PromotionListSchema>

export const GetRecommendationsRequestSchema = z.object({
  campaignArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
        }),
    )
    .exactOptional(),
  itemId: z
    .intersection(
      ItemIDSchema,
      z
        .any()
        .meta({
          description:
            '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
        }),
    )
    .exactOptional(),
  userId: z
    .intersection(
      UserIDSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
        }),
    )
    .exactOptional(),
  numResults: z
    .intersection(
      NumResultsSchema,
      z
        .any()
        .meta({
          description: 'The number of results to return. The default is 25. The maximum is 500.',
        }),
    )
    .exactOptional(),
  context: z
    .intersection(
      ContextSchema,
      z
        .any()
        .meta({
          description:
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        }),
    )
    .exactOptional(),
  filterArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
        }),
    )
    .exactOptional(),
  filterValues: z
    .intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
        }),
    )
    .exactOptional(),
  recommenderArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
        }),
    )
    .exactOptional(),
  promotions: z
    .intersection(
      PromotionListSchema,
      z
        .any()
        .meta({
          description:
            'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
        }),
    )
    .exactOptional(),
})

export type GetRecommendationsRequestSchema = z.infer<typeof GetRecommendationsRequestSchema>
