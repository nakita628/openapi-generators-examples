import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudRetailV2alphaAttributesConfigSchema,
  GoogleCloudRetailV2alphaAudienceSchema,
  GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema,
  GoogleCloudRetailV2alphaCatalogAttributeSchema,
  GoogleCloudRetailV2alphaColorInfoSchema,
  GoogleCloudRetailV2alphaCompleteQueryResponseSchema,
  GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
  GoogleCloudRetailV2alphaCompletionDetailSchema,
  GoogleCloudRetailV2alphaControlSchema,
  GoogleCloudRetailV2alphaCustomAttributeSchema,
  GoogleCloudRetailV2alphaFulfillmentInfoSchema,
  GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema,
  GoogleCloudRetailV2alphaImageSchema,
  GoogleCloudRetailV2alphaImportErrorsConfigSchema,
  GoogleCloudRetailV2alphaListCatalogsResponseSchema,
  GoogleCloudRetailV2alphaListControlsResponseSchema,
  GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema,
  GoogleCloudRetailV2alphaListModelsResponseSchema,
  GoogleCloudRetailV2alphaListProductsResponseSchema,
  GoogleCloudRetailV2alphaListServingConfigsResponseSchema,
  GoogleCloudRetailV2alphaLocalInventorySchema,
  GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema,
  GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema,
  GoogleCloudRetailV2alphaModelSchema,
  GoogleCloudRetailV2alphaModelServingConfigListSchema,
  GoogleCloudRetailV2alphaPredictResponseSchema,
  GoogleCloudRetailV2alphaPriceInfoSchema,
  GoogleCloudRetailV2alphaProductDetailSchema,
  GoogleCloudRetailV2alphaProductInputConfigSchema,
  GoogleCloudRetailV2alphaProductSchema,
  GoogleCloudRetailV2alphaPromotionSchema,
  GoogleCloudRetailV2alphaPurchaseTransactionSchema,
  GoogleCloudRetailV2alphaRatingSchema,
  GoogleCloudRetailV2alphaRuleSchema,
  GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema,
  GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema,
  GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema,
  GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
  GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema,
  GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema,
  GoogleCloudRetailV2alphaSearchResponseSchema,
  GoogleCloudRetailV2alphaServingConfigSchema,
  GoogleCloudRetailV2alphaUserEventInputConfigSchema,
  GoogleCloudRetailV2alphaUserEventSchema,
  GoogleCloudRetailV2alphaUserInfoSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  postV2alphaAttributesConfigAddCatalogAttribute: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{attributesConfig}:addCatalogAttribute',
      tags: ['projects'],
      description:
        'Adds the specified CatalogAttribute to the AttributesConfig. If the CatalogAttribute to add already exists, an ALREADY_EXISTS error is returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        attributesConfig: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        catalogAttribute: GoogleCloudRetailV2alphaCatalogAttributeSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaAttributesConfigSchema),
  postV2alphaAttributesConfigBatchRemoveCatalogAttributes: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{attributesConfig}:batchRemoveCatalogAttributes',
      tags: ['projects'],
      description: 'Removes all specified CatalogAttributes from the AttributesConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        attributesConfig: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        attributeKeys: z
          .array(z.string())
          .meta({
            description:
              'Required. The attribute name keys of the CatalogAttributes to delete. A maximum of 1000 catalog attributes can be deleted in a batch.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema),
  postV2alphaAttributesConfigRemoveCatalogAttribute: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{attributesConfig}:removeCatalogAttribute',
      tags: ['projects'],
      description:
        'Removes the specified CatalogAttribute from the AttributesConfig. If the CatalogAttribute to remove does not exist, a NOT_FOUND error is returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        attributesConfig: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaAttributesConfigSchema),
  postV2alphaAttributesConfigReplaceCatalogAttribute: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{attributesConfig}:replaceCatalogAttribute',
      tags: ['projects'],
      description:
        'Replaces the specified CatalogAttribute in the AttributesConfig by updating the catalog attribute with the same CatalogAttribute.key. If the CatalogAttribute to replace does not exist, a NOT_FOUND error is returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        attributesConfig: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        catalogAttribute: GoogleCloudRetailV2alphaCatalogAttributeSchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'Indicates which fields in the provided CatalogAttribute to update. The following are NOT supported: * CatalogAttribute.key If not set, all supported fields are updated.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaAttributesConfigSchema),
  getV2alphaCatalogCompleteQuery: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{catalog}:completeQuery',
      tags: ['projects'],
      description:
        'Completes the specified prefix with keyword suggestions. This feature is only available for users who have Retail Search enabled. Enable Retail Search on Cloud Console before using this feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        catalog: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dataset: z.string().exactOptional(),
        deviceType: z.string().exactOptional(),
        enableAttributeSuggestions: z.stringbool().exactOptional(),
        entity: z.string().exactOptional(),
        languageCodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxSuggestions: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        visitorId: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaCompleteQueryResponseSchema),
  getV2alphaCatalogGetDefaultBranch: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{catalog}:getDefaultBranch',
      tags: ['projects'],
      description:
        'Get which branch is currently default branch set by CatalogService.SetDefaultBranch method under a specified parent catalog.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        catalog: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema),
  postV2alphaCatalogSetDefaultBranch: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{catalog}:setDefaultBranch',
      tags: ['projects'],
      description:
        'Set a specified branch id as default branch. API methods such as SearchService.Search, ProductService.GetProduct, ProductService.ListProducts will treat requests using "default_branch" to the actual branch id set as default. For example, if `projects/*/locations/*/catalogs/*/branches/1` is set as default, setting SearchRequest.branch to `projects/*/locations/*/catalogs/*/branches/default_branch` is equivalent to setting SearchRequest.branch to `projects/*/locations/*/catalogs/*/branches/1`. Using multiple branches can be useful when developers would like to have a staging branch to test and verify for future usage. When it becomes ready, developers switch on the staging branch using this API while keeping using `projects/*/locations/*/catalogs/*/branches/default_branch` as SearchRequest.branch to route the traffic to this staging branch. CAUTION: If you have live predict/search traffic, switching the default branch could potentially cause outages if the ID space of the new branch is very different from the old one. More specifically: * PredictionService will only return product IDs from branch {newBranch}. * SearchService will only return product IDs from branch {newBranch} (if branch is not explicitly set). * UserEventService will only join events with products from branch {newBranch}.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        catalog: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        branchId: z
          .string()
          .meta({
            description:
              'The final component of the resource name of a branch. This field must be one of "0", "1" or "2". Otherwise, an INVALID_ARGUMENT error is returned. If there are no sufficient active products in the targeted branch and force is not set, a FAILED_PRECONDITION error is returned.',
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({
            description:
              'If set to true, it permits switching to a branch with branch_id even if it has no sufficient active products.',
          })
          .exactOptional(),
        note: z
          .string()
          .meta({
            description:
              'Some note on this request, this can be retrieved by CatalogService.GetDefaultBranch before next valid default branch set occurs. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  getV2alphaName: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaName: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{name}',
      tags: ['projects'],
      description:
        'Creates a MerchantCenterAccountLink. MerchantCenterAccountLink cannot be set to a different oneof field, if so an INVALID_ARGUMENT is returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        branchId: z
          .string()
          .meta({
            description:
              "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
          })
          .exactOptional(),
        feedFilters: z
          .array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema)
          .meta({
            description:
              'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
          })
          .exactOptional(),
        feedLabel: z
          .string()
          .meta({
            description:
              'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
            readOnly: true,
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
          })
          .exactOptional(),
        merchantCenterAccountId: z
          .string()
          .meta({
            description:
              'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({ description: 'Output only. Google Cloud project ID.', readOnly: true })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'])
          .meta({ description: 'Output only. Represents the state of the link.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  deleteV2alphaName: oc
    .route({
      method: 'DELETE',
      path: '/v2alpha/{name}',
      tags: ['projects'],
      description:
        'Deletes a ServingConfig. Returns a NotFound error if the ServingConfig does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  patchV2alphaName: oc
    .route({
      method: 'PATCH',
      path: '/v2alpha/{name}',
      tags: ['projects'],
      description: 'Updates a ServingConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        boostControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        diversityLevel: z
          .string()
          .meta({
            description:
              'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
          })
          .exactOptional(),
        diversityType: z
          .enum(['DIVERSITY_TYPE_UNSPECIFIED', 'RULE_BASED_DIVERSITY', 'DATA_DRIVEN_DIVERSITY'])
          .meta({
            description:
              'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
          })
          .exactOptional(),
        doNotAssociateControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        dynamicFacetSpec:
          GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema.exactOptional(),
        enableCategoryFilterLevel: z
          .string()
          .meta({
            description:
              "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
          })
          .exactOptional(),
        facetControlIds: z
          .array(z.string())
          .meta({
            description:
              'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        filterControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        ignoreControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        modelId: z
          .string()
          .meta({
            description:
              'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
          })
          .exactOptional(),
        onewaySynonymsControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        personalizationSpec:
          GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema.exactOptional(),
        priceRerankingLevel: z
          .string()
          .meta({
            description:
              'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
          })
          .exactOptional(),
        redirectControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        replacementControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        solutionTypes: z
          .array(
            z.enum([
              'SOLUTION_TYPE_UNSPECIFIED',
              'SOLUTION_TYPE_RECOMMENDATION',
              'SOLUTION_TYPE_SEARCH',
            ]),
          )
          .meta({
            description:
              'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
          })
          .exactOptional(),
        twowaySynonymsControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaServingConfigSchema),
  getV2alphaNameOperations: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema),
  postV2alphaNamePause: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{name}:pause',
      tags: ['projects'],
      description: 'Pauses the training of an existing model.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaModelSchema),
  postV2alphaNameResume: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{name}:resume',
      tags: ['projects'],
      description: 'Resumes the training of an existing model.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaModelSchema),
  postV2alphaNameSetInventory: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{name}:setInventory',
      tags: ['projects'],
      description:
        'Updates inventory information for a Product while respecting the last update timestamps of each inventory field. This process is asynchronous and does not require the Product to exist before updating fulfillment information. If the request is valid, the update is enqueued and processed downstream. As a consequence, when a response is returned, updates are not immediately manifested in the Product queried by ProductService.GetProduct or ProductService.ListProducts. When inventory is updated with ProductService.CreateProduct and ProductService.UpdateProduct, the specified inventory field value(s) overwrite any existing value(s) while ignoring the last update time for this field. Furthermore, the last update times for the specified inventory fields are overwritten by the times of the ProductService.CreateProduct or ProductService.UpdateProduct request. If no inventory fields are set in CreateProductRequest.product, then any pre-existing inventory information for this product is used. If no inventory fields are set in SetInventoryRequest.set_mask, then any existing inventory information is preserved. Pre-existing inventory information can only be updated with ProductService.SetInventory, ProductService.AddFulfillmentPlaces, and ProductService.RemoveFulfillmentPlaces. The returned Operations is obsolete after one day, and the GetOperation API returns `NOT_FOUND` afterwards. If conflicting updates are issued, the Operations associated with the stale updates are not marked as done until they are obsolete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMissing: z
          .boolean()
          .meta({
            description:
              'If set to true, and the Product with name Product.name is not found, the inventory update will still be processed and retained for at most 1 day until the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
          })
          .exactOptional(),
        inventory: GoogleCloudRetailV2alphaProductSchema.exactOptional(),
        setMask: z
          .string()
          .meta({
            description:
              'Indicates which inventory fields in the provided Product to update. At least one field must be provided. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
          })
          .exactOptional(),
        setTime: z
          .string()
          .meta({
            description:
              'The time when the request is issued, used to prevent out-of-order updates on inventory fields with the last update time recorded. If not provided, the internal system time will be used.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaNameTune: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{name}:tune',
      tags: ['projects'],
      description: 'Tunes an existing model.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2alphaParentCatalogs: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{parent}/catalogs',
      tags: ['projects'],
      description: 'Lists all the Catalogs associated with the project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaListCatalogsResponseSchema),
  postV2alphaParentCompletionDataImport: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/completionData:import',
      tags: ['projects'],
      description:
        'Bulk import of processed completion dataset. Request processing is asynchronous. Partial updating is not supported. The operation is successfully finished only after the imported suggestions are indexed successfully and ready for serving. The process takes hours. This feature is only available for users who have Retail Search enabled. Enable Retail Search on Cloud Console before using this feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inputConfig: GoogleCloudRetailV2alphaCompletionDataInputConfigSchema.exactOptional(),
        notificationPubsubTopic: z
          .string()
          .meta({
            description:
              'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2alphaParentControls: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{parent}/controls',
      tags: ['projects'],
      description: 'Lists all Controls by their parent Catalog.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaListControlsResponseSchema),
  postV2alphaParentControls: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/controls',
      tags: ['projects'],
      description:
        'Creates a Control. If the Control to create already exists, an ALREADY_EXISTS error is returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        controlId: z.string().exactOptional(),
        associatedServingConfigIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.',
          })
          .exactOptional(),
        facetSpec: GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`',
          })
          .exactOptional(),
        rule: GoogleCloudRetailV2alphaRuleSchema.exactOptional(),
        searchSolutionUseCase: z
          .array(
            z.enum([
              'SEARCH_SOLUTION_USE_CASE_UNSPECIFIED',
              'SEARCH_SOLUTION_USE_CASE_SEARCH',
              'SEARCH_SOLUTION_USE_CASE_BROWSE',
            ]),
          )
          .meta({
            description:
              'Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.',
          })
          .exactOptional(),
        solutionTypes: z
          .array(
            z.enum([
              'SOLUTION_TYPE_UNSPECIFIED',
              'SOLUTION_TYPE_RECOMMENDATION',
              'SOLUTION_TYPE_SEARCH',
            ]),
          )
          .meta({
            description:
              'Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaControlSchema),
  getV2alphaParentMerchantCenterAccountLinks: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{parent}/merchantCenterAccountLinks',
      tags: ['projects'],
      description: 'Lists all MerchantCenterAccountLinks under the specified parent Catalog.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema),
  getV2alphaParentModels: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{parent}/models',
      tags: ['projects'],
      description: 'Lists all the models linked to this event store.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaListModelsResponseSchema),
  postV2alphaParentModels: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/models',
      tags: ['projects'],
      description: 'Creates a new model.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp the Recommendation Model was created at.',
            readOnly: true,
          })
          .exactOptional(),
        dataState: z
          .enum(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR'])
          .meta({
            description:
              'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
          })
          .exactOptional(),
        filteringOption: z
          .enum([
            'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
            'RECOMMENDATIONS_FILTERING_DISABLED',
            'RECOMMENDATIONS_FILTERING_ENABLED',
          ])
          .meta({
            description:
              'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
          })
          .exactOptional(),
        lastTuneTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the latest successful tune finished.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
          })
          .exactOptional(),
        optimizationObjective: z
          .string()
          .meta({
            description:
              'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
          })
          .exactOptional(),
        pageOptimizationConfig:
          GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema.exactOptional(),
        periodicTuningState: z
          .enum([
            'PERIODIC_TUNING_STATE_UNSPECIFIED',
            'PERIODIC_TUNING_DISABLED',
            'ALL_TUNING_DISABLED',
            'PERIODIC_TUNING_ENABLED',
          ])
          .meta({
            description:
              'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
          })
          .exactOptional(),
        servingConfigLists: z
          .array(GoogleCloudRetailV2alphaModelServingConfigListSchema)
          .meta({
            description:
              'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
            readOnly: true,
          })
          .exactOptional(),
        servingState: z
          .enum(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED'])
          .meta({
            description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
            readOnly: true,
          })
          .exactOptional(),
        trainingState: z
          .enum(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING'])
          .meta({
            description:
              'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
          })
          .exactOptional(),
        tuningOperation: z
          .string()
          .meta({
            description:
              'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2alphaParentProducts: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{parent}/products',
      tags: ['projects'],
      description: 'Gets a list of Products.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        requireTotalSize: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaListProductsResponseSchema),
  postV2alphaParentProducts: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/products',
      tags: ['projects'],
      description: 'Creates a Product.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        productId: z.string().exactOptional(),
        attributes: z
          .record(z.string(), GoogleCloudRetailV2alphaCustomAttributeSchema)
          .meta({
            description:
              'Highly encouraged. Extra product attributes to be included. For example, for products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the attributes here. Features that can take on one of a limited number of possible values. Two types of features can be set are: Textual features. some examples would be the brand/maker of a product, or country of a customer. Numerical features. Some examples would be the height/weight of a product, or age of a customer. For example: `{ "vendor": {"text": ["vendor123", "vendor456"]}, "lengths_cm": {"numbers":[2.3, 15.4]}, "heights_cm": {"numbers":[8.1, 6.4]} }`. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * Max entries count: 200. * The key must be a UTF-8 encoded string with a length limit of 128 characters. * For indexable attribute, the key must match the pattern: `a-zA-Z0-9*`. For example, `key0LikeThis` or `KEY_1_LIKE_THIS`. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a non-empty UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed.',
          })
          .exactOptional(),
        audience: GoogleCloudRetailV2alphaAudienceSchema.exactOptional(),
        availability: z
          .enum(['AVAILABILITY_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'PREORDER', 'BACKORDER'])
          .meta({
            description:
              'The online availability of the Product. Default to Availability.IN_STOCK. Corresponding properties: Google Merchant Center property [availability](https://support.google.com/merchants/answer/6324448). Schema.org property [Offer.availability](https://schema.org/availability).',
          })
          .exactOptional(),
        availableQuantity: z
          .int32()
          .meta({ description: 'The available quantity of the item.' })
          .exactOptional(),
        availableTime: z
          .string()
          .meta({
            description:
              'The timestamp when this Product becomes available for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT.',
          })
          .exactOptional(),
        brands: z
          .array(z.string())
          .meta({
            description:
              'The brands of the product. A maximum of 30 brands are allowed. Each brand must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [brand](https://support.google.com/merchants/answer/6324351). Schema.org property [Product.brand](https://schema.org/brand).',
          })
          .exactOptional(),
        categories: z
          .array(z.string())
          .meta({
            description:
              'Product categories. This field is repeated for supporting one product belonging to several parallel categories. Strongly recommended using the full path for better search / recommendation quality. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categories": [ "Shoes & Accessories > Shoes", "Sports & Fitness > Athletic Clothing > Shoes" ] Must be set for Type.PRIMARY Product otherwise an INVALID_ARGUMENT error is returned. At most 250 values are allowed per Product. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property google_product_category. Schema.org property [Product.category] (https://schema.org/category). [mc_google_product_category]: https://support.google.com/merchants/answer/6324436',
          })
          .exactOptional(),
        collectionMemberIds: z
          .array(z.string())
          .meta({
            description:
              'The id of the collection members when type is Type.COLLECTION. Non-existent product ids are allowed. The type of the members must be either Type.PRIMARY or Type.VARIANT otherwise an INVALID_ARGUMENT error is thrown. Should not set it for other types. A maximum of 1000 values are allowed. Otherwise, an INVALID_ARGUMENT error is return.',
          })
          .exactOptional(),
        colorInfo: GoogleCloudRetailV2alphaColorInfoSchema.exactOptional(),
        conditions: z
          .array(z.string())
          .meta({
            description:
              'The condition of the product. Strongly encouraged to use the standard values: "new", "refurbished", "used". A maximum of 1 value is allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [condition](https://support.google.com/merchants/answer/6324469). Schema.org property [Offer.itemCondition](https://schema.org/itemCondition).',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Product description. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [description](https://support.google.com/merchants/answer/6324468). Schema.org property [Product.description](https://schema.org/description).',
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'The timestamp when this product becomes unavailable for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, the Product is not available for SearchService.Search after expire_time. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts. expire_time must be later than available_time and publish_time, otherwise an INVALID_ARGUMENT error is thrown. Corresponding properties: Google Merchant Center property [expiration_date](https://support.google.com/merchants/answer/6324499).',
          })
          .exactOptional(),
        fulfillmentInfo: z
          .array(GoogleCloudRetailV2alphaFulfillmentInfoSchema)
          .meta({
            description:
              'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods. All the elements must have distinct FulfillmentInfo.type. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        gtin: z
          .string()
          .meta({
            description:
              'The Global Trade Item Number (GTIN) of the product. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. This field must be a Unigram. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [gtin](https://support.google.com/merchants/answer/6324461). Schema.org property [Product.isbn](https://schema.org/isbn), [Product.gtin8](https://schema.org/gtin8), [Product.gtin12](https://schema.org/gtin12), [Product.gtin13](https://schema.org/gtin13), or [Product.gtin14](https://schema.org/gtin14). If the value is not a valid GTIN, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Immutable. Product identifier, which is the final component of name. For example, this field is "id_1", if name is `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/id_1`. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [id](https://support.google.com/merchants/answer/6324405). Schema.org property [Product.sku](https://schema.org/sku).',
          })
          .exactOptional(),
        images: z
          .array(GoogleCloudRetailV2alphaImageSchema)
          .meta({
            description:
              'Product images for the product. We highly recommend putting the main image first. A maximum of 300 images are allowed. Corresponding properties: Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). For product prediction, this field is ignored and the model automatically detects the text language. The Product can include text in different languages, but duplicating Products to provide text in multiple languages can result in degraded model performance. For product search this field is in use. It defaults to "en-US" if unset.',
          })
          .exactOptional(),
        localInventories: z
          .array(GoogleCloudRetailV2alphaLocalInventorySchema)
          .meta({
            description:
              'Output only. A list of local inventories specific to different places. This field can be managed by ProductService.AddLocalInventories and ProductService.RemoveLocalInventories APIs if fine-grained, high-volume updates are necessary.',
            readOnly: true,
          })
          .exactOptional(),
        materials: z
          .array(z.string())
          .meta({
            description:
              'The material of the product. For example, "leather", "wooden". A maximum of 20 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 200 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [material](https://support.google.com/merchants/answer/6324410). Schema.org property [Product.material](https://schema.org/material).',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. Full resource name of the product, such as `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/product_id`.',
          })
          .exactOptional(),
        patterns: z
          .array(z.string())
          .meta({
            description:
              'The pattern or graphic print of the product. For example, "striped", "polka dot", "paisley". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [pattern](https://support.google.com/merchants/answer/6324483). Schema.org property [Product.pattern](https://schema.org/pattern).',
          })
          .exactOptional(),
        priceInfo: GoogleCloudRetailV2alphaPriceInfoSchema.exactOptional(),
        primaryProductId: z
          .string()
          .meta({
            description:
              'Variant group identifier. Must be an id, with the same parent branch with this product. Otherwise, an error is thrown. For Type.PRIMARY Products, this field can only be empty or set to the same value as id. For VARIANT Products, this field cannot be empty. A maximum of 2,000 products are allowed to share the same Type.PRIMARY Product. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [item_group_id](https://support.google.com/merchants/answer/6324507). Schema.org property [Product.inProductGroupWithID](https://schema.org/inProductGroupWithID).',
          })
          .exactOptional(),
        promotions: z
          .array(GoogleCloudRetailV2alphaPromotionSchema)
          .meta({
            description:
              'The promotions applied to the product. A maximum of 10 values are allowed per Product. Only Promotion.promotion_id will be used, other fields will be ignored if set.',
          })
          .exactOptional(),
        publishTime: z
          .string()
          .meta({
            description:
              'The timestamp when the product is published by the retailer for the first time, which indicates the freshness of the products. Note that this field is different from available_time, given it purely describes product freshness regardless of when it is available on search and recommendation.',
          })
          .exactOptional(),
        rating: GoogleCloudRetailV2alphaRatingSchema.exactOptional(),
        retrievableFields: z
          .string()
          .meta({
            description:
              'Indicates which fields in the Products are returned in SearchResponse. Supported fields for all types: * audience * availability * brands * color_info * conditions * gtin * materials * name * patterns * price_info * rating * sizes * title * uri Supported fields only for Type.PRIMARY and Type.COLLECTION: * categories * description * images Supported fields only for Type.VARIANT: * Only the first image in images To mark attributes as retrievable, include paths of the form "attributes.key" where "key" is the key of a custom attribute, as specified in attributes. For Type.PRIMARY and Type.COLLECTION, the following fields are always returned in SearchResponse by default: * name For Type.VARIANT, the following fields are always returned in by default: * name * color_info The maximum number of paths is 30. Otherwise, an INVALID_ARGUMENT error is returned. Note: Returning more fields in SearchResponse can increase response payload size and serving latency. This field is deprecated. Use the retrievable site-wide control instead.',
          })
          .exactOptional(),
        sizes: z
          .array(z.string())
          .meta({
            description:
              'The size of the product. To represent different size systems or size types, consider using this format: [[[size_system:]size_type:]size_value]. For example, in "US:MENS:M", "US" represents size system; "MENS" represents size type; "M" represents size value. In "GIRLS:27", size system is empty; "GIRLS" represents size type; "27" represents size value. In "32 inches", both size system and size type are empty, while size value is "32 inches". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [size](https://support.google.com/merchants/answer/6324492), [size_type](https://support.google.com/merchants/answer/6324497), and [size_system](https://support.google.com/merchants/answer/6324502). Schema.org property [Product.size](https://schema.org/size).',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Custom tags associated with the product. At most 250 values are allowed per Product. This value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This tag can be used for filtering recommendation results by passing the tag as part of the PredictRequest.filter. Corresponding properties: Google Merchant Center property [custom_label_0–4](https://support.google.com/merchants/answer/6324473).',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Required. Product title. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [title](https://support.google.com/merchants/answer/6324415). Schema.org property [Product.name](https://schema.org/name).',
          })
          .exactOptional(),
        ttl: z
          .string()
          .meta({
            description:
              'Input only. The TTL (time to live) of the product. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, it must be a non-negative value, and expire_time is set as current timestamp plus ttl. The derived expire_time is returned in the output and ttl is left blank when retrieving the Product. If it is set, the product is not available for SearchService.Search after current timestamp plus ttl. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts.',
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'PRIMARY', 'VARIANT', 'COLLECTION'])
          .meta({
            description:
              'Immutable. The type of the product. Default to Catalog.product_level_config.ingestion_product_type if unset.',
          })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description:
              'Canonical URL directly linking to the product detail page. It is strongly recommended to provide a valid uri for the product, otherwise the service performance could be significantly degraded. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [link](https://support.google.com/merchants/answer/6324416). Schema.org property [Offer.url](https://schema.org/url).',
          })
          .exactOptional(),
        variants: z
          .array(GoogleCloudRetailV2alphaProductSchema)
          .meta({
            description:
              "Output only. Product variants grouped together on primary product which share similar product attributes. It's automatically grouped by primary_product_id for all the product variants. Only populated for Type.PRIMARY Products. Note: This field is OUTPUT_ONLY for ProductService.GetProduct. Do not set this field in API requests.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaProductSchema),
  postV2alphaParentProductsImport: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/products:import',
      tags: ['projects'],
      description:
        'Bulk import of multiple Products. Request processing may be synchronous. Non-existing items are created. Note that it is possible for a subset of the Products to be successfully updated.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        errorsConfig: GoogleCloudRetailV2alphaImportErrorsConfigSchema.exactOptional(),
        inputConfig: GoogleCloudRetailV2alphaProductInputConfigSchema.exactOptional(),
        notificationPubsubTopic: z
          .string()
          .meta({
            description:
              'Full Pub/Sub topic name for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`. It has to be within the same project as ImportProductsRequest.parent. Make sure that `service-@gcp-sa-retail.iam.gserviceaccount.com` has the `pubsub.topics.publish` IAM permission on the topic.',
          })
          .exactOptional(),
        reconciliationMode: z
          .enum(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL'])
          .meta({
            description:
              'The mode of reconciliation between existing products and the products to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Deprecated. This field has no effect.' })
          .exactOptional(),
        skipDefaultBranchProtection: z
          .boolean()
          .meta({
            description:
              'If true, this performs the FULL import even if it would delete a large proportion of the products in the default branch, which could potentially cause outages if you have live predict/search traffic. Only supported when ImportProductsRequest.reconciliation_mode is set to `FULL`.',
          })
          .exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'Indicates which fields in the provided imported `products` to update. If not set, all fields are updated.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaParentProductsPurge: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/products:purge',
      tags: ['projects'],
      description:
        'Permanently deletes all selected Products under a branch. This process is asynchronous. If the request is valid, the removal will be enqueued and processed offline. Depending on the number of Products, this operation could take hours to complete. Before the operation completes, some Products may still be returned by ProductService.GetProduct or ProductService.ListProducts. Depending on the number of Products, this operation could take hours to complete. To get a sample of Products that would be deleted, set PurgeProductsRequest.force to false.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Required. The filter string to specify the products to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. "*" implies delete all items in a branch. The eligible fields for filtering are: * `availability`: Double quoted Product.availability string. * `create_time` : in ISO 8601 "zulu" format. Supported syntax: * Comparators (">", "<", ">=", "<=", "="). Examples: * create_time <= "2015-02-13T17:05:46Z" * availability = "IN_STOCK" * Conjunctions ("AND") Examples: * create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER" * Disjunctions ("OR") Examples: * create_time <= "2015-02-13T17:05:46Z" OR availability = "IN_STOCK" * Can support nested queries. Examples: * (create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER") OR (create_time >= "2015-02-14T13:03:32Z" AND availability = "IN_STOCK") * Filter Limits: * Filter should not contain more than 6 conditions. * Max nesting depth should not exceed 2 levels. Examples queries: * Delete back order products created before a timestamp. create_time <= "2015-02-13T17:05:46Z" OR availability = "BACKORDER"',
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({
            description:
              'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any products.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2alphaParentServingConfigs: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{parent}/servingConfigs',
      tags: ['projects'],
      description: 'Lists all ServingConfigs linked to this catalog.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaListServingConfigsResponseSchema),
  postV2alphaParentServingConfigs: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/servingConfigs',
      tags: ['projects'],
      description:
        'Creates a ServingConfig. A maximum of 100 ServingConfigs are allowed in a Catalog, otherwise a FAILED_PRECONDITION error is returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        servingConfigId: z.string().exactOptional(),
        boostControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        diversityLevel: z
          .string()
          .meta({
            description:
              'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
          })
          .exactOptional(),
        diversityType: z
          .enum(['DIVERSITY_TYPE_UNSPECIFIED', 'RULE_BASED_DIVERSITY', 'DATA_DRIVEN_DIVERSITY'])
          .meta({
            description:
              'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
          })
          .exactOptional(),
        doNotAssociateControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        dynamicFacetSpec:
          GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema.exactOptional(),
        enableCategoryFilterLevel: z
          .string()
          .meta({
            description:
              "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
          })
          .exactOptional(),
        facetControlIds: z
          .array(z.string())
          .meta({
            description:
              'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        filterControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        ignoreControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        modelId: z
          .string()
          .meta({
            description:
              'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/servingConfig/*`',
          })
          .exactOptional(),
        onewaySynonymsControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        personalizationSpec:
          GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema.exactOptional(),
        priceRerankingLevel: z
          .string()
          .meta({
            description:
              'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
          })
          .exactOptional(),
        redirectControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        replacementControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
        solutionTypes: z
          .array(
            z.enum([
              'SOLUTION_TYPE_UNSPECIFIED',
              'SOLUTION_TYPE_RECOMMENDATION',
              'SOLUTION_TYPE_SEARCH',
            ]),
          )
          .meta({
            description:
              'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
          })
          .exactOptional(),
        twowaySynonymsControlIds: z
          .array(z.string())
          .meta({
            description:
              'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaServingConfigSchema),
  getV2alphaParentUserEventsCollect: oc
    .route({
      method: 'GET',
      path: '/v2alpha/{parent}/userEvents:collect',
      tags: ['projects'],
      description:
        'Writes a single user event from the browser. This uses a GET request to due to browser restriction of POST-ing to a 3rd party domain. This method is used only by the Retail API JavaScript pixel and Google Tag Manager. Users should not call this method directly.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ets: z.string().exactOptional(),
        prebuiltRule: z.string().exactOptional(),
        rawJson: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        userEvent: z.string().exactOptional(),
      }),
    )
    .output(GoogleApiHttpBodySchema),
  postV2alphaParentUserEventsImport: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/userEvents:import',
      tags: ['projects'],
      description:
        'Bulk import of User events. Request processing might be synchronous. Events that already exist are skipped. Use this method for backfilling historical user events. `Operation.response` is of type `ImportResponse`. Note that it is possible for a subset of the items to be successfully inserted. `Operation.metadata` is of type `ImportMetadata`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        errorsConfig: GoogleCloudRetailV2alphaImportErrorsConfigSchema.exactOptional(),
        inputConfig: GoogleCloudRetailV2alphaUserEventInputConfigSchema.exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaParentUserEventsPurge: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/userEvents:purge',
      tags: ['projects'],
      description:
        'Deletes permanently all user events specified by the filter provided. Depending on the number of events specified by the filter, this operation could take hours or days to complete. To test a filter, use the list command first.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Required. The filter string to specify the events to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: Double quoted UserEvent.event_type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: Double quoted string. Specifying this will delete all events associated with a visitor. * `userId`: Double quoted string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({
            description:
              'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any user events.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaParentUserEventsRejoin: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/userEvents:rejoin',
      tags: ['projects'],
      description:
        'Starts a user-event rejoin operation with latest product catalog. Events are not annotated with detailed product information for products that are missing from the catalog when the user event is ingested. These events are stored as unjoined events with limited usage on training and serving. You can use this method to start a join operation on specified events with the latest version of product catalog. You can also use this method to correct events joined with the wrong product catalog. A rejoin operation can take hours or days to complete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userEventRejoinScope: z
          .enum(['USER_EVENT_REJOIN_SCOPE_UNSPECIFIED', 'JOINED_EVENTS', 'UNJOINED_EVENTS'])
          .meta({
            description:
              'The type of the user event rejoin to define the scope and range of the user events to be rejoined with the latest product catalog. Defaults to `USER_EVENT_REJOIN_SCOPE_UNSPECIFIED` if this field is not set, or set to an invalid integer value.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaParentUserEventsWrite: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{parent}/userEvents:write',
      tags: ['projects'],
      description: 'Writes a single user event.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        writeAsync: z.stringbool().exactOptional(),
        attributes: z
          .record(z.string(), GoogleCloudRetailV2alphaCustomAttributeSchema)
          .meta({
            description:
              'Extra user event features to include in the recommendation model. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Retail API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
          })
          .exactOptional(),
        attributionToken: z
          .string()
          .meta({
            description:
              "Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be a valid PredictResponse.attribution_token for user events that are the result of PredictionService.Predict. The value must be a valid SearchResponse.attribution_token for user events that are the result of SearchService.Search. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
          })
          .exactOptional(),
        cartId: z
          .string()
          .meta({
            description:
              'The ID or name of the associated shopping cart. This ID is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `purchase-complete`, or `shopping-cart-page-view` events.',
          })
          .exactOptional(),
        completionDetail: GoogleCloudRetailV2alphaCompletionDetailSchema.exactOptional(),
        entity: z
          .string()
          .meta({
            description:
              'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. It is recommended to set this field to get better per-entity search, completion and prediction results.',
          })
          .exactOptional(),
        eventTime: z
          .string()
          .meta({
            description:
              'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
          })
          .exactOptional(),
        eventType: z
          .string()
          .meta({
            description:
              'Required. User event type. Allowed values are: * `add-to-cart`: Products being added to cart. * `category-page-view`: Special pages such as sale or promotion pages viewed. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed. * `promotion-offered`: Promotion is offered to a user. * `promotion-not-offered`: Promotion is not offered to a user. * `purchase-complete`: User finishing a purchase. * `search`: Product search. * `shopping-cart-page-view`: User viewing a shopping cart.',
          })
          .exactOptional(),
        experimentIds: z
          .array(z.string())
          .meta({
            description:
              'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Retail API, using different recommendation models).',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. See SearchRequest.filter for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        offset: z
          .int32()
          .meta({
            description:
              'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({
            description:
              'The order in which products are returned. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        pageCategories: z
          .array(z.string())
          .meta({
            description:
              'The categories associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"]. Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        pageViewId: z
          .string()
          .meta({
            description:
              'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
          })
          .exactOptional(),
        productDetails: z
          .array(GoogleCloudRetailV2alphaProductDetailSchema)
          .meta({
            description:
              'The main product details related to the event. This field is optional except for the following event types: * `add-to-cart` * `detail-page-view` * `purchase-complete` In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different product_details is desired. The end user may have not finished browsing the whole page yet.',
          })
          .exactOptional(),
        purchaseTransaction: GoogleCloudRetailV2alphaPurchaseTransactionSchema.exactOptional(),
        referrerUri: z
          .string()
          .meta({
            description:
              'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
          })
          .exactOptional(),
        searchQuery: z
          .string()
          .meta({
            description:
              "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
          })
          .exactOptional(),
        sessionId: z
          .string()
          .meta({
            description:
              'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the sesion_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add visitor_id as prefix.',
          })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description:
              "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
          })
          .exactOptional(),
        userInfo: GoogleCloudRetailV2alphaUserInfoSchema.exactOptional(),
        visitorId: z
          .string()
          .meta({
            description:
              "Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.",
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaUserEventSchema),
  postV2alphaPlacementPredict: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{placement}:predict',
      tags: ['projects'],
      description: 'Makes a recommendation prediction.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        placement: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Filter for restricting prediction results with a length limit of 5,000 characters. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to products that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1,000 characters. Note: "Recently viewed" models don\'t support tag filtering at the moment. * filterOutOfStockItems. Restricts predictions to products that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, the API will return *no* results. If instead you want empty result sets to return generic (unfiltered) popular products, set `strictFiltering` to False in `PredictRequest.params`. Note that the API will never return items with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices. If `filterSyntaxV2` is set to true under the `params` field, then attribute-based expressions are expected instead of the above described tag-based syntax. Examples: * (colors: ANY("Red", "Blue")) AND NOT (categories: ANY("Phones")) * (availability: ANY("IN_STOCK")) AND (colors: ANY("Red") OR categories: ANY("Phones")) For more information, see [Filter recommendations](https://cloud.google.com/retail/docs/filter-recs).',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Maximum number of results to return. Set this property to the number of prediction results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ description: 'This field is not used; leave it unset.' })
          .exactOptional(),
        params: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Additional domain specific parameters for the predictions. Allowed values: * `returnProduct`: Boolean. If set to true, the associated product object will be returned in the `results.metadata` field in the prediction response. * `returnScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned product will be set in the `results.metadata` field in the prediction response. The given 'score' indicates the probability of a product being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular products instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request-level control and adjusts prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request-level control and adjusts prediction results based on product category. * `filterSyntaxV2`: Boolean. False by default. If set to true, the `filter` field is interpreteted according to the new, attribute-based syntax.",
          })
          .exactOptional(),
        userEvent: GoogleCloudRetailV2alphaUserEventSchema.exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'Use validate only mode for this prediction query. If set to true, a dummy model will be used that returns arbitrary products. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaPredictResponseSchema),
  postV2alphaPlacementSearch: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{placement}:search',
      tags: ['projects'],
      description:
        'Performs a search. This feature is only available for users who have Retail Search enabled. Enable Retail Search on Cloud Console before using this feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        placement: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        boostSpec: GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema.exactOptional(),
        branch: z
          .string()
          .meta({
            description:
              'The branch resource name, such as `projects/*/locations/global/catalogs/default_catalog/branches/0`. Use "default_branch" as the branch ID or leave this field empty, to search products under the default branch.',
          })
          .exactOptional(),
        canonicalFilter: z
          .string()
          .meta({
            description:
              'The default filter that is applied when a user performs a search without checking any filters on the search page. The filter applied to every search request when quality improvement such as query expansion is needed. For example, if a query does not have enough results, an expanded query with SearchRequest.canonical_filter will be returned as a supplement of the original query. This field is strongly recommended to achieve high search quality. See SearchRequest.filter for more details about filter syntax.',
          })
          .exactOptional(),
        dynamicFacetSpec:
          GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema.exactOptional(),
        entity: z
          .string()
          .meta({
            description:
              'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. If this is set, it should be exactly matched with UserEvent.entity to get search results boosted by entity.',
          })
          .exactOptional(),
        facetSpecs: z
          .array(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema)
          .meta({
            description:
              'Facet specifications for faceted search. If empty, no facets are returned. A maximum of 200 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. Filter expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#filter). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
          })
          .exactOptional(),
        offset: z
          .int32()
          .meta({
            description:
              'A 0-indexed integer that specifies the current offset (that is, starting result location, amongst the Products deemed by the API as relevant) in search results. This field is only considered if page_token is unset. If this field is negative, an INVALID_ARGUMENT is returned.',
          })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({
            description:
              'The order in which products are returned. Products can be ordered by a field in an Product object. Leave it unset if ordered by relevance. OrderBy expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#order). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
          })
          .exactOptional(),
        pageCategories: z
          .array(z.string())
          .meta({
            description:
              'The categories associated with a category page. Must be set for category navigation queries to achieve good search quality. The format should be the same as UserEvent.page_categories; To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"].',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Maximum number of Products to return. If unspecified, defaults to a reasonable value. The maximum allowed value is 120. Values above 120 will be coerced to 120. If this field is negative, an INVALID_ARGUMENT is returned.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'A page token SearchResponse.next_page_token, received from a previous SearchService.Search call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to SearchService.Search must match the call that provided the page token. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        personalizationSpec:
          GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema.exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'Raw search query. If this field is empty, the request is considered a category browsing request and returned results are based on filter and page_categories.',
          })
          .exactOptional(),
        queryExpansionSpec:
          GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema.exactOptional(),
        relevanceThreshold: z
          .enum(['RELEVANCE_THRESHOLD_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'LOWEST'])
          .meta({
            description:
              'The relevance threshold of the search results. Defaults to RelevanceThreshold.HIGH, which means only the most relevant results are shown, and the least number of results are returned. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#relevance_thresholding).',
          })
          .exactOptional(),
        searchMode: z
          .enum(['SEARCH_MODE_UNSPECIFIED', 'PRODUCT_SEARCH_ONLY', 'FACETED_SEARCH_ONLY'])
          .meta({
            description:
              'The search mode of the search request. If not specified, a single search request triggers both product search and faceted search.',
          })
          .exactOptional(),
        spellCorrectionSpec:
          GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema.exactOptional(),
        userInfo: GoogleCloudRetailV2alphaUserInfoSchema.exactOptional(),
        variantRollupKeys: z
          .array(z.string())
          .meta({
            description:
              'The keys to fetch and rollup the matching variant Products attributes, FulfillmentInfo or LocalInventorys attributes. The attributes from all the matching variant Products or LocalInventorys are merged and de-duplicated. Notice that rollup attributes will lead to extra query latency. Maximum number of keys is 30. For FulfillmentInfo, a fulfillment type and a fulfillment ID must be provided in the format of "fulfillmentType.fulfillmentId". E.g., in "pickupInStore.store123", "pickupInStore" is fulfillment type and "store123" is the store ID. Supported keys are: * colorFamilies * price * originalPrice * discount * variantId * inventory(place_id,price) * inventory(place_id,original_price) * inventory(place_id,attributes.key), where key is any key in the Product.local_inventories.attributes map. * attributes.key, where key is any key in the Product.attributes map. * pickupInStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "pickup-in-store". * shipToStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "ship-to-store". * sameDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "same-day-delivery". * nextDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "next-day-delivery". * customFulfillment1.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-1". * customFulfillment2.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-2". * customFulfillment3.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-3". * customFulfillment4.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-4". * customFulfillment5.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-5". If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        visitorId: z
          .string()
          .meta({
            description:
              'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. This should be the same identifier as UserEvent.visitor_id. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaSearchResponseSchema),
  postV2alphaProductAddFulfillmentPlaces: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{product}:addFulfillmentPlaces',
      tags: ['projects'],
      description:
        'It is recommended to use the ProductService.AddLocalInventories method instead of ProductService.AddFulfillmentPlaces. ProductService.AddLocalInventories achieves the same results but provides more fine-grained control over ingesting local inventory data. Incrementally adds place IDs to Product.fulfillment_info.place_ids. This process is asynchronous and does not require the Product to exist before updating fulfillment information. If the request is valid, the update will be enqueued and processed downstream. As a consequence, when a response is returned, the added place IDs are not immediately manifested in the Product queried by ProductService.GetProduct or ProductService.ListProducts. The returned Operations will be obsolete after 1 day, and GetOperation API will return NOT_FOUND afterwards. If conflicting updates are issued, the Operations associated with the stale updates will not be marked as done until being obsolete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        product: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        addTime: z
          .string()
          .meta({
            description:
              'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
          })
          .exactOptional(),
        allowMissing: z
          .boolean()
          .meta({
            description:
              'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
          })
          .exactOptional(),
        placeIds: z
          .array(z.string())
          .meta({
            description:
              'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery" to be added for this type. Duplicate IDs will be automatically ignored. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned. If the total number of place IDs exceeds 2000 for this type after adding, then the update will be rejected.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaProductAddLocalInventories: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{product}:addLocalInventories',
      tags: ['projects'],
      description:
        'Updates local inventory information for a Product at a list of places, while respecting the last update timestamps of each inventory field. This process is asynchronous and does not require the Product to exist before updating inventory information. If the request is valid, the update will be enqueued and processed downstream. As a consequence, when a response is returned, updates are not immediately manifested in the Product queried by ProductService.GetProduct or ProductService.ListProducts. Local inventory information can only be modified using this method. ProductService.CreateProduct and ProductService.UpdateProduct has no effect on local inventories. The returned Operations will be obsolete after 1 day, and GetOperation API will return NOT_FOUND afterwards. If conflicting updates are issued, the Operations associated with the stale updates will not be marked as done until being obsolete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        product: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        addMask: z
          .string()
          .meta({
            description:
              'Indicates which inventory fields in the provided list of LocalInventory to update. The field is updated to the provided value. If a field is set while the place does not have a previous local inventory, the local inventory at that store is created. If a field is set while the value of that field is not provided, the original field value, if it exists, is deleted. If the mask is not set or set with empty paths, all inventory fields will be updated. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
          })
          .exactOptional(),
        addTime: z
          .string()
          .meta({
            description:
              'The time when the inventory updates are issued. Used to prevent out-of-order updates on local inventory fields. If not provided, the internal system time will be used.',
          })
          .exactOptional(),
        allowMissing: z
          .boolean()
          .meta({
            description:
              'If set to true, and the Product is not found, the local inventory will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
          })
          .exactOptional(),
        localInventories: z
          .array(GoogleCloudRetailV2alphaLocalInventorySchema)
          .meta({
            description:
              'Required. A list of inventory information at difference places. Each place is identified by its place ID. At most 3000 inventories are allowed per request.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaProductRemoveFulfillmentPlaces: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{product}:removeFulfillmentPlaces',
      tags: ['projects'],
      description:
        'It is recommended to use the ProductService.RemoveLocalInventories method instead of ProductService.RemoveFulfillmentPlaces. ProductService.RemoveLocalInventories achieves the same results but provides more fine-grained control over ingesting local inventory data. Incrementally removes place IDs from a Product.fulfillment_info.place_ids. This process is asynchronous and does not require the Product to exist before updating fulfillment information. If the request is valid, the update will be enqueued and processed downstream. As a consequence, when a response is returned, the removed place IDs are not immediately manifested in the Product queried by ProductService.GetProduct or ProductService.ListProducts. The returned Operations will be obsolete after 1 day, and GetOperation API will return NOT_FOUND afterwards. If conflicting updates are issued, the Operations associated with the stale updates will not be marked as done until being obsolete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        product: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMissing: z
          .boolean()
          .meta({
            description:
              'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
          })
          .exactOptional(),
        placeIds: z
          .array(z.string())
          .meta({
            description:
              'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery", to be removed for this type. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
          })
          .exactOptional(),
        removeTime: z
          .string()
          .meta({
            description:
              'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaProductRemoveLocalInventories: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{product}:removeLocalInventories',
      tags: ['projects'],
      description:
        'Remove local inventory information for a Product at a list of places at a removal timestamp. This process is asynchronous. If the request is valid, the removal will be enqueued and processed downstream. As a consequence, when a response is returned, removals are not immediately manifested in the Product queried by ProductService.GetProduct or ProductService.ListProducts. Local inventory information can only be removed using this method. ProductService.CreateProduct and ProductService.UpdateProduct has no effect on local inventories. The returned Operations will be obsolete after 1 day, and GetOperation API will return NOT_FOUND afterwards. If conflicting updates are issued, the Operations associated with the stale updates will not be marked as done until being obsolete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        product: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMissing: z
          .boolean()
          .meta({
            description:
              'If set to true, and the Product is not found, the local inventory removal request will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
          })
          .exactOptional(),
        placeIds: z
          .array(z.string())
          .meta({
            description:
              'Required. A list of place IDs to have their inventory deleted. At most 3000 place IDs are allowed per request.',
          })
          .exactOptional(),
        removeTime: z
          .string()
          .meta({
            description:
              'The time when the inventory deletions are issued. Used to prevent out-of-order updates and deletions on local inventory fields. If not provided, the internal system time will be used.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV2alphaServingConfigAddControl: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{servingConfig}:addControl',
      tags: ['projects'],
      description:
        "Enables a Control on the specified ServingConfig. The control is added in the last position of the list of controls it belongs to (e.g. if it's a facet spec control it will be applied in the last position of servingConfig.facetSpecIds) Returns a ALREADY_EXISTS error if the control has already been applied. Returns a FAILED_PRECONDITION error if the addition could exceed maximum number of control allowed for that type of control.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        servingConfig: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        controlId: z
          .string()
          .meta({
            description:
              'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config - if id is not found a NOT_FOUND error is returned.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaServingConfigSchema),
  postV2alphaServingConfigRemoveControl: oc
    .route({
      method: 'POST',
      path: '/v2alpha/{servingConfig}:removeControl',
      tags: ['projects'],
      description:
        'Disables a Control on the specified ServingConfig. The control is removed from the ServingConfig. Returns a NOT_FOUND error if the Control is not enabled for the ServingConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        servingConfig: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        controlId: z
          .string()
          .meta({
            description:
              'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudRetailV2alphaServingConfigSchema),
}
