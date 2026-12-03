import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        attributesConfig: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        catalogAttribute: v.optional(GoogleCloudRetailV2alphaCatalogAttributeSchema),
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
      v.object({
        attributesConfig: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        attributeKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. The attribute name keys of the CatalogAttributes to delete. A maximum of 1000 catalog attributes can be deleted in a batch.',
            ),
          ),
        ),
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
      v.object({
        attributesConfig: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        attributesConfig: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        catalogAttribute: v.optional(GoogleCloudRetailV2alphaCatalogAttributeSchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates which fields in the provided CatalogAttribute to update. The following are NOT supported: * CatalogAttribute.key If not set, all supported fields are updated.',
            ),
          ),
        ),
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
      v.object({
        catalog: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dataset: v.optional(v.string()),
        deviceType: v.optional(v.string()),
        enableAttributeSuggestions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        entity: v.optional(v.string()),
        languageCodes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxSuggestions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        query: v.optional(v.string()),
        visitorId: v.optional(v.string()),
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
      v.object({
        catalog: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        catalog: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        branchId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The final component of the resource name of a branch. This field must be one of "0", "1" or "2". Otherwise, an INVALID_ARGUMENT error is returned. If there are no sufficient active products in the targeted branch and force is not set, a FAILED_PRECONDITION error is returned.',
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, it permits switching to a branch with branch_id even if it has no sufficient active products.',
            ),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Some note on this request, this can be retrieved by CatalogService.GetDefaultBranch before next valid default branch set occurs. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.optional(v.string()),
        branchId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
            ),
          ),
        ),
        feedFilters: v.optional(
          v.pipe(
            v.array(
              GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema,
            ),
            v.description(
              'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
            ),
          ),
        ),
        feedLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
            ),
          ),
        ),
        merchantCenterAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Google Cloud project ID.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED']),
            v.description('Output only. Represents the state of the link.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        boostControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        diversityLevel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
            ),
          ),
        ),
        diversityType: v.optional(
          v.pipe(
            v.picklist([
              'DIVERSITY_TYPE_UNSPECIFIED',
              'RULE_BASED_DIVERSITY',
              'DATA_DRIVEN_DIVERSITY',
            ]),
            v.description(
              'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
            ),
          ),
        ),
        doNotAssociateControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        dynamicFacetSpec: v.optional(GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema),
        enableCategoryFilterLevel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
            ),
          ),
        ),
        facetControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        filterControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        ignoreControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        modelId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
            ),
          ),
        ),
        onewaySynonymsControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        personalizationSpec: v.optional(
          GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
        ),
        priceRerankingLevel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
            ),
          ),
        ),
        redirectControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        replacementControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        solutionTypes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'SOLUTION_TYPE_UNSPECIFIED',
                'SOLUTION_TYPE_RECOMMENDATION',
                'SOLUTION_TYPE_SEARCH',
              ]),
            ),
            v.description(
              'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
            ),
          ),
        ),
        twowaySynonymsControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, and the Product with name Product.name is not found, the inventory update will still be processed and retained for at most 1 day until the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
            ),
          ),
        ),
        inventory: v.optional(GoogleCloudRetailV2alphaProductSchema),
        setMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates which inventory fields in the provided Product to update. At least one field must be provided. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
            ),
          ),
        ),
        setTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the request is issued, used to prevent out-of-order updates on inventory fields with the last update time recorded. If not provided, the internal system time will be used.',
            ),
          ),
        ),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inputConfig: v.optional(GoogleCloudRetailV2alphaCompletionDataInputConfigSchema),
        notificationPubsubTopic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        controlId: v.optional(v.string()),
        associatedServingConfigIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.',
            ),
          ),
        ),
        facetSpec: v.optional(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`',
            ),
          ),
        ),
        rule: v.optional(GoogleCloudRetailV2alphaRuleSchema),
        searchSolutionUseCase: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'SEARCH_SOLUTION_USE_CASE_UNSPECIFIED',
                'SEARCH_SOLUTION_USE_CASE_SEARCH',
                'SEARCH_SOLUTION_USE_CASE_BROWSE',
              ]),
            ),
            v.description(
              'Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.',
            ),
          ),
        ),
        solutionTypes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'SOLUTION_TYPE_UNSPECIFIED',
                'SOLUTION_TYPE_RECOMMENDATION',
                'SOLUTION_TYPE_SEARCH',
              ]),
            ),
            v.description(
              'Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Timestamp the Recommendation Model was created at.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataState: v.optional(
          v.pipe(
            v.picklist(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR']),
            v.description(
              'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
            ),
          ),
        ),
        filteringOption: v.optional(
          v.pipe(
            v.picklist([
              'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
              'RECOMMENDATIONS_FILTERING_DISABLED',
              'RECOMMENDATIONS_FILTERING_ENABLED',
            ]),
            v.description(
              'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
            ),
          ),
        ),
        lastTuneTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the latest successful tune finished.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
            ),
          ),
        ),
        optimizationObjective: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
            ),
          ),
        ),
        pageOptimizationConfig: v.optional(
          GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema,
        ),
        periodicTuningState: v.optional(
          v.pipe(
            v.picklist([
              'PERIODIC_TUNING_STATE_UNSPECIFIED',
              'PERIODIC_TUNING_DISABLED',
              'ALL_TUNING_DISABLED',
              'PERIODIC_TUNING_ENABLED',
            ]),
            v.description(
              'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
            ),
          ),
        ),
        servingConfigLists: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaModelServingConfigListSchema),
            v.description(
              'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        servingState: v.optional(
          v.pipe(
            v.picklist(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED']),
            v.description('Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        trainingState: v.optional(
          v.pipe(
            v.picklist(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING']),
            v.description(
              'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
            ),
          ),
        ),
        tuningOperation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
        requireTotalSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.optional(v.string()),
        attributes: v.optional(
          v.pipe(
            v.record(v.string(), GoogleCloudRetailV2alphaCustomAttributeSchema),
            v.description(
              'Highly encouraged. Extra product attributes to be included. For example, for products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the attributes here. Features that can take on one of a limited number of possible values. Two types of features can be set are: Textual features. some examples would be the brand/maker of a product, or country of a customer. Numerical features. Some examples would be the height/weight of a product, or age of a customer. For example: `{ "vendor": {"text": ["vendor123", "vendor456"]}, "lengths_cm": {"numbers":[2.3, 15.4]}, "heights_cm": {"numbers":[8.1, 6.4]} }`. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * Max entries count: 200. * The key must be a UTF-8 encoded string with a length limit of 128 characters. * For indexable attribute, the key must match the pattern: `a-zA-Z0-9*`. For example, `key0LikeThis` or `KEY_1_LIKE_THIS`. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a non-empty UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed.',
            ),
          ),
        ),
        audience: v.optional(GoogleCloudRetailV2alphaAudienceSchema),
        availability: v.optional(
          v.pipe(
            v.picklist([
              'AVAILABILITY_UNSPECIFIED',
              'IN_STOCK',
              'OUT_OF_STOCK',
              'PREORDER',
              'BACKORDER',
            ]),
            v.description(
              'The online availability of the Product. Default to Availability.IN_STOCK. Corresponding properties: Google Merchant Center property [availability](https://support.google.com/merchants/answer/6324448). Schema.org property [Offer.availability](https://schema.org/availability).',
            ),
          ),
        ),
        availableQuantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The available quantity of the item.'),
          ),
        ),
        availableTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when this Product becomes available for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT.',
            ),
          ),
        ),
        brands: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The brands of the product. A maximum of 30 brands are allowed. Each brand must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [brand](https://support.google.com/merchants/answer/6324351). Schema.org property [Product.brand](https://schema.org/brand).',
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Product categories. This field is repeated for supporting one product belonging to several parallel categories. Strongly recommended using the full path for better search / recommendation quality. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categories": [ "Shoes & Accessories > Shoes", "Sports & Fitness > Athletic Clothing > Shoes" ] Must be set for Type.PRIMARY Product otherwise an INVALID_ARGUMENT error is returned. At most 250 values are allowed per Product. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property google_product_category. Schema.org property [Product.category] (https://schema.org/category). [mc_google_product_category]: https://support.google.com/merchants/answer/6324436',
            ),
          ),
        ),
        collectionMemberIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The id of the collection members when type is Type.COLLECTION. Non-existent product ids are allowed. The type of the members must be either Type.PRIMARY or Type.VARIANT otherwise an INVALID_ARGUMENT error is thrown. Should not set it for other types. A maximum of 1000 values are allowed. Otherwise, an INVALID_ARGUMENT error is return.',
            ),
          ),
        ),
        colorInfo: v.optional(GoogleCloudRetailV2alphaColorInfoSchema),
        conditions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The condition of the product. Strongly encouraged to use the standard values: "new", "refurbished", "used". A maximum of 1 value is allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [condition](https://support.google.com/merchants/answer/6324469). Schema.org property [Offer.itemCondition](https://schema.org/itemCondition).',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Product description. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [description](https://support.google.com/merchants/answer/6324468). Schema.org property [Product.description](https://schema.org/description).',
            ),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when this product becomes unavailable for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, the Product is not available for SearchService.Search after expire_time. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts. expire_time must be later than available_time and publish_time, otherwise an INVALID_ARGUMENT error is thrown. Corresponding properties: Google Merchant Center property [expiration_date](https://support.google.com/merchants/answer/6324499).',
            ),
          ),
        ),
        fulfillmentInfo: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaFulfillmentInfoSchema),
            v.description(
              'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods. All the elements must have distinct FulfillmentInfo.type. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        gtin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Global Trade Item Number (GTIN) of the product. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. This field must be a Unigram. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [gtin](https://support.google.com/merchants/answer/6324461). Schema.org property [Product.isbn](https://schema.org/isbn), [Product.gtin8](https://schema.org/gtin8), [Product.gtin12](https://schema.org/gtin12), [Product.gtin13](https://schema.org/gtin13), or [Product.gtin14](https://schema.org/gtin14). If the value is not a valid GTIN, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Product identifier, which is the final component of name. For example, this field is "id_1", if name is `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/id_1`. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [id](https://support.google.com/merchants/answer/6324405). Schema.org property [Product.sku](https://schema.org/sku).',
            ),
          ),
        ),
        images: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaImageSchema),
            v.description(
              'Product images for the product. We highly recommend putting the main image first. A maximum of 300 images are allowed. Corresponding properties: Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
            ),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). For product prediction, this field is ignored and the model automatically detects the text language. The Product can include text in different languages, but duplicating Products to provide text in multiple languages can result in degraded model performance. For product search this field is in use. It defaults to "en-US" if unset.',
            ),
          ),
        ),
        localInventories: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaLocalInventorySchema),
            v.description(
              'Output only. A list of local inventories specific to different places. This field can be managed by ProductService.AddLocalInventories and ProductService.RemoveLocalInventories APIs if fine-grained, high-volume updates are necessary.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        materials: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The material of the product. For example, "leather", "wooden". A maximum of 20 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 200 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [material](https://support.google.com/merchants/answer/6324410). Schema.org property [Product.material](https://schema.org/material).',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Full resource name of the product, such as `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/product_id`.',
            ),
          ),
        ),
        patterns: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The pattern or graphic print of the product. For example, "striped", "polka dot", "paisley". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [pattern](https://support.google.com/merchants/answer/6324483). Schema.org property [Product.pattern](https://schema.org/pattern).',
            ),
          ),
        ),
        priceInfo: v.optional(GoogleCloudRetailV2alphaPriceInfoSchema),
        primaryProductId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Variant group identifier. Must be an id, with the same parent branch with this product. Otherwise, an error is thrown. For Type.PRIMARY Products, this field can only be empty or set to the same value as id. For VARIANT Products, this field cannot be empty. A maximum of 2,000 products are allowed to share the same Type.PRIMARY Product. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [item_group_id](https://support.google.com/merchants/answer/6324507). Schema.org property [Product.inProductGroupWithID](https://schema.org/inProductGroupWithID).',
            ),
          ),
        ),
        promotions: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaPromotionSchema),
            v.description(
              'The promotions applied to the product. A maximum of 10 values are allowed per Product. Only Promotion.promotion_id will be used, other fields will be ignored if set.',
            ),
          ),
        ),
        publishTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the product is published by the retailer for the first time, which indicates the freshness of the products. Note that this field is different from available_time, given it purely describes product freshness regardless of when it is available on search and recommendation.',
            ),
          ),
        ),
        rating: v.optional(GoogleCloudRetailV2alphaRatingSchema),
        retrievableFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates which fields in the Products are returned in SearchResponse. Supported fields for all types: * audience * availability * brands * color_info * conditions * gtin * materials * name * patterns * price_info * rating * sizes * title * uri Supported fields only for Type.PRIMARY and Type.COLLECTION: * categories * description * images Supported fields only for Type.VARIANT: * Only the first image in images To mark attributes as retrievable, include paths of the form "attributes.key" where "key" is the key of a custom attribute, as specified in attributes. For Type.PRIMARY and Type.COLLECTION, the following fields are always returned in SearchResponse by default: * name For Type.VARIANT, the following fields are always returned in by default: * name * color_info The maximum number of paths is 30. Otherwise, an INVALID_ARGUMENT error is returned. Note: Returning more fields in SearchResponse can increase response payload size and serving latency. This field is deprecated. Use the retrievable site-wide control instead.',
            ),
          ),
        ),
        sizes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The size of the product. To represent different size systems or size types, consider using this format: [[[size_system:]size_type:]size_value]. For example, in "US:MENS:M", "US" represents size system; "MENS" represents size type; "M" represents size value. In "GIRLS:27", size system is empty; "GIRLS" represents size type; "27" represents size value. In "32 inches", both size system and size type are empty, while size value is "32 inches". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [size](https://support.google.com/merchants/answer/6324492), [size_type](https://support.google.com/merchants/answer/6324497), and [size_system](https://support.google.com/merchants/answer/6324502). Schema.org property [Product.size](https://schema.org/size).',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Custom tags associated with the product. At most 250 values are allowed per Product. This value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This tag can be used for filtering recommendation results by passing the tag as part of the PredictRequest.filter. Corresponding properties: Google Merchant Center property [custom_label_0–4](https://support.google.com/merchants/answer/6324473).',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Product title. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [title](https://support.google.com/merchants/answer/6324415). Schema.org property [Product.name](https://schema.org/name).',
            ),
          ),
        ),
        ttl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The TTL (time to live) of the product. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, it must be a non-negative value, and expire_time is set as current timestamp plus ttl. The derived expire_time is returned in the output and ttl is left blank when retrieving the Product. If it is set, the product is not available for SearchService.Search after current timestamp plus ttl. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'PRIMARY', 'VARIANT', 'COLLECTION']),
            v.description(
              'Immutable. The type of the product. Default to Catalog.product_level_config.ingestion_product_type if unset.',
            ),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Canonical URL directly linking to the product detail page. It is strongly recommended to provide a valid uri for the product, otherwise the service performance could be significantly degraded. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [link](https://support.google.com/merchants/answer/6324416). Schema.org property [Offer.url](https://schema.org/url).',
            ),
          ),
        ),
        variants: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaProductSchema),
            v.description(
              "Output only. Product variants grouped together on primary product which share similar product attributes. It's automatically grouped by primary_product_id for all the product variants. Only populated for Type.PRIMARY Products. Note: This field is OUTPUT_ONLY for ProductService.GetProduct. Do not set this field in API requests.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        errorsConfig: v.optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
        inputConfig: v.optional(GoogleCloudRetailV2alphaProductInputConfigSchema),
        notificationPubsubTopic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Full Pub/Sub topic name for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`. It has to be within the same project as ImportProductsRequest.parent. Make sure that `service-@gcp-sa-retail.iam.gserviceaccount.com` has the `pubsub.topics.publish` IAM permission on the topic.',
            ),
          ),
        ),
        reconciliationMode: v.optional(
          v.pipe(
            v.picklist(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL']),
            v.description(
              'The mode of reconciliation between existing products and the products to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        ),
        skipDefaultBranchProtection: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, this performs the FULL import even if it would delete a large proportion of the products in the default branch, which could potentially cause outages if you have live predict/search traffic. Only supported when ImportProductsRequest.reconciliation_mode is set to `FULL`.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates which fields in the provided imported `products` to update. If not set, all fields are updated.',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The filter string to specify the products to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. "*" implies delete all items in a branch. The eligible fields for filtering are: * `availability`: Double quoted Product.availability string. * `create_time` : in ISO 8601 "zulu" format. Supported syntax: * Comparators (">", "<", ">=", "<=", "="). Examples: * create_time <= "2015-02-13T17:05:46Z" * availability = "IN_STOCK" * Conjunctions ("AND") Examples: * create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER" * Disjunctions ("OR") Examples: * create_time <= "2015-02-13T17:05:46Z" OR availability = "IN_STOCK" * Can support nested queries. Examples: * (create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER") OR (create_time >= "2015-02-14T13:03:32Z" AND availability = "IN_STOCK") * Filter Limits: * Filter should not contain more than 6 conditions. * Max nesting depth should not exceed 2 levels. Examples queries: * Delete back order products created before a timestamp. create_time <= "2015-02-13T17:05:46Z" OR availability = "BACKORDER"',
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any products.',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        servingConfigId: v.optional(v.string()),
        boostControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        diversityLevel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
            ),
          ),
        ),
        diversityType: v.optional(
          v.pipe(
            v.picklist([
              'DIVERSITY_TYPE_UNSPECIFIED',
              'RULE_BASED_DIVERSITY',
              'DATA_DRIVEN_DIVERSITY',
            ]),
            v.description(
              'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
            ),
          ),
        ),
        doNotAssociateControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        dynamicFacetSpec: v.optional(GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema),
        enableCategoryFilterLevel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
            ),
          ),
        ),
        facetControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        filterControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        ignoreControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        modelId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/servingConfig/*`',
            ),
          ),
        ),
        onewaySynonymsControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        personalizationSpec: v.optional(
          GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
        ),
        priceRerankingLevel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
            ),
          ),
        ),
        redirectControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        replacementControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
        solutionTypes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'SOLUTION_TYPE_UNSPECIFIED',
                'SOLUTION_TYPE_RECOMMENDATION',
                'SOLUTION_TYPE_SEARCH',
              ]),
            ),
            v.description(
              'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
            ),
          ),
        ),
        twowaySynonymsControlIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ets: v.optional(v.string()),
        prebuiltRule: v.optional(v.string()),
        rawJson: v.optional(v.string()),
        uri: v.optional(v.string()),
        userEvent: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        errorsConfig: v.optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
        inputConfig: v.optional(GoogleCloudRetailV2alphaUserEventInputConfigSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The filter string to specify the events to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: Double quoted UserEvent.event_type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: Double quoted string. Specifying this will delete all events associated with a visitor. * `userId`: Double quoted string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any user events.',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userEventRejoinScope: v.optional(
          v.pipe(
            v.picklist(['USER_EVENT_REJOIN_SCOPE_UNSPECIFIED', 'JOINED_EVENTS', 'UNJOINED_EVENTS']),
            v.description(
              'The type of the user event rejoin to define the scope and range of the user events to be rejoined with the latest product catalog. Defaults to `USER_EVENT_REJOIN_SCOPE_UNSPECIFIED` if this field is not set, or set to an invalid integer value.',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        writeAsync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.record(v.string(), GoogleCloudRetailV2alphaCustomAttributeSchema),
            v.description(
              'Extra user event features to include in the recommendation model. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Retail API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
            ),
          ),
        ),
        attributionToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be a valid PredictResponse.attribution_token for user events that are the result of PredictionService.Predict. The value must be a valid SearchResponse.attribution_token for user events that are the result of SearchService.Search. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
            ),
          ),
        ),
        cartId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID or name of the associated shopping cart. This ID is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `purchase-complete`, or `shopping-cart-page-view` events.',
            ),
          ),
        ),
        completionDetail: v.optional(GoogleCloudRetailV2alphaCompletionDetailSchema),
        entity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. It is recommended to set this field to get better per-entity search, completion and prediction results.',
            ),
          ),
        ),
        eventTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
            ),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. User event type. Allowed values are: * `add-to-cart`: Products being added to cart. * `category-page-view`: Special pages such as sale or promotion pages viewed. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed. * `promotion-offered`: Promotion is offered to a user. * `promotion-not-offered`: Promotion is not offered to a user. * `purchase-complete`: User finishing a purchase. * `search`: Product search. * `shopping-cart-page-view`: User viewing a shopping cart.',
            ),
          ),
        ),
        experimentIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Retail API, using different recommendation models).',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. See SearchRequest.filter for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        orderBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The order in which products are returned. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        pageCategories: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The categories associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"]. Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        pageViewId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
            ),
          ),
        ),
        productDetails: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaProductDetailSchema),
            v.description(
              'The main product details related to the event. This field is optional except for the following event types: * `add-to-cart` * `detail-page-view` * `purchase-complete` In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different product_details is desired. The end user may have not finished browsing the whole page yet.',
            ),
          ),
        ),
        purchaseTransaction: v.optional(GoogleCloudRetailV2alphaPurchaseTransactionSchema),
        referrerUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
            ),
          ),
        ),
        searchQuery: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
            ),
          ),
        ),
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the sesion_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add visitor_id as prefix.',
            ),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
            ),
          ),
        ),
        userInfo: v.optional(GoogleCloudRetailV2alphaUserInfoSchema),
        visitorId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.",
            ),
          ),
        ),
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
      v.object({
        placement: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter for restricting prediction results with a length limit of 5,000 characters. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to products that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1,000 characters. Note: "Recently viewed" models don\'t support tag filtering at the moment. * filterOutOfStockItems. Restricts predictions to products that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, the API will return *no* results. If instead you want empty result sets to return generic (unfiltered) popular products, set `strictFiltering` to False in `PredictRequest.params`. Note that the API will never return items with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices. If `filterSyntaxV2` is set to true under the `params` field, then attribute-based expressions are expected instead of the above described tag-based syntax. Examples: * (colors: ANY("Red", "Blue")) AND NOT (categories: ANY("Phones")) * (availability: ANY("IN_STOCK")) AND (colors: ANY("Red") OR categories: ANY("Phones")) For more information, see [Filter recommendations](https://cloud.google.com/retail/docs/filter-recs).',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum number of results to return. Set this property to the number of prediction results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(v.string(), v.description('This field is not used; leave it unset.')),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              "Additional domain specific parameters for the predictions. Allowed values: * `returnProduct`: Boolean. If set to true, the associated product object will be returned in the `results.metadata` field in the prediction response. * `returnScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned product will be set in the `results.metadata` field in the prediction response. The given 'score' indicates the probability of a product being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular products instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request-level control and adjusts prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request-level control and adjusts prediction results based on product category. * `filterSyntaxV2`: Boolean. False by default. If set to true, the `filter` field is interpreteted according to the new, attribute-based syntax.",
            ),
          ),
        ),
        userEvent: v.optional(GoogleCloudRetailV2alphaUserEventSchema),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Use validate only mode for this prediction query. If set to true, a dummy model will be used that returns arbitrary products. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
            ),
          ),
        ),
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
      v.object({
        placement: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        boostSpec: v.optional(GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The branch resource name, such as `projects/*/locations/global/catalogs/default_catalog/branches/0`. Use "default_branch" as the branch ID or leave this field empty, to search products under the default branch.',
            ),
          ),
        ),
        canonicalFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The default filter that is applied when a user performs a search without checking any filters on the search page. The filter applied to every search request when quality improvement such as query expansion is needed. For example, if a query does not have enough results, an expanded query with SearchRequest.canonical_filter will be returned as a supplement of the original query. This field is strongly recommended to achieve high search quality. See SearchRequest.filter for more details about filter syntax.',
            ),
          ),
        ),
        dynamicFacetSpec: v.optional(GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema),
        entity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. If this is set, it should be exactly matched with UserEvent.entity to get search results boosted by entity.',
            ),
          ),
        ),
        facetSpecs: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema),
            v.description(
              'Facet specifications for faceted search. If empty, no facets are returned. A maximum of 200 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. Filter expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#filter). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'A 0-indexed integer that specifies the current offset (that is, starting result location, amongst the Products deemed by the API as relevant) in search results. This field is only considered if page_token is unset. If this field is negative, an INVALID_ARGUMENT is returned.',
            ),
          ),
        ),
        orderBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The order in which products are returned. Products can be ordered by a field in an Product object. Leave it unset if ordered by relevance. OrderBy expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#order). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
            ),
          ),
        ),
        pageCategories: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The categories associated with a category page. Must be set for category navigation queries to achieve good search quality. The format should be the same as UserEvent.page_categories; To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"].',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum number of Products to return. If unspecified, defaults to a reasonable value. The maximum allowed value is 120. Values above 120 will be coerced to 120. If this field is negative, an INVALID_ARGUMENT is returned.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A page token SearchResponse.next_page_token, received from a previous SearchService.Search call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to SearchService.Search must match the call that provided the page token. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        personalizationSpec: v.optional(
          GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Raw search query. If this field is empty, the request is considered a category browsing request and returned results are based on filter and page_categories.',
            ),
          ),
        ),
        queryExpansionSpec: v.optional(
          GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema,
        ),
        relevanceThreshold: v.optional(
          v.pipe(
            v.picklist(['RELEVANCE_THRESHOLD_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'LOWEST']),
            v.description(
              'The relevance threshold of the search results. Defaults to RelevanceThreshold.HIGH, which means only the most relevant results are shown, and the least number of results are returned. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#relevance_thresholding).',
            ),
          ),
        ),
        searchMode: v.optional(
          v.pipe(
            v.picklist(['SEARCH_MODE_UNSPECIFIED', 'PRODUCT_SEARCH_ONLY', 'FACETED_SEARCH_ONLY']),
            v.description(
              'The search mode of the search request. If not specified, a single search request triggers both product search and faceted search.',
            ),
          ),
        ),
        spellCorrectionSpec: v.optional(
          GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema,
        ),
        userInfo: v.optional(GoogleCloudRetailV2alphaUserInfoSchema),
        variantRollupKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The keys to fetch and rollup the matching variant Products attributes, FulfillmentInfo or LocalInventorys attributes. The attributes from all the matching variant Products or LocalInventorys are merged and de-duplicated. Notice that rollup attributes will lead to extra query latency. Maximum number of keys is 30. For FulfillmentInfo, a fulfillment type and a fulfillment ID must be provided in the format of "fulfillmentType.fulfillmentId". E.g., in "pickupInStore.store123", "pickupInStore" is fulfillment type and "store123" is the store ID. Supported keys are: * colorFamilies * price * originalPrice * discount * variantId * inventory(place_id,price) * inventory(place_id,original_price) * inventory(place_id,attributes.key), where key is any key in the Product.local_inventories.attributes map. * attributes.key, where key is any key in the Product.attributes map. * pickupInStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "pickup-in-store". * shipToStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "ship-to-store". * sameDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "same-day-delivery". * nextDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "next-day-delivery". * customFulfillment1.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-1". * customFulfillment2.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-2". * customFulfillment3.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-3". * customFulfillment4.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-4". * customFulfillment5.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-5". If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        visitorId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. This should be the same identifier as UserEvent.visitor_id. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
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
      v.object({
        product: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        addTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
            ),
          ),
        ),
        allowMissing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
            ),
          ),
        ),
        placeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery" to be added for this type. Duplicate IDs will be automatically ignored. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned. If the total number of place IDs exceeds 2000 for this type after adding, then the update will be rejected.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
            ),
          ),
        ),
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
      v.object({
        product: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        addMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates which inventory fields in the provided list of LocalInventory to update. The field is updated to the provided value. If a field is set while the place does not have a previous local inventory, the local inventory at that store is created. If a field is set while the value of that field is not provided, the original field value, if it exists, is deleted. If the mask is not set or set with empty paths, all inventory fields will be updated. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
            ),
          ),
        ),
        addTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the inventory updates are issued. Used to prevent out-of-order updates on local inventory fields. If not provided, the internal system time will be used.',
            ),
          ),
        ),
        allowMissing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, and the Product is not found, the local inventory will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
            ),
          ),
        ),
        localInventories: v.optional(
          v.pipe(
            v.array(GoogleCloudRetailV2alphaLocalInventorySchema),
            v.description(
              'Required. A list of inventory information at difference places. Each place is identified by its place ID. At most 3000 inventories are allowed per request.',
            ),
          ),
        ),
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
      v.object({
        product: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
            ),
          ),
        ),
        placeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery", to be removed for this type. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
            ),
          ),
        ),
        removeTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
            ),
          ),
        ),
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
      v.object({
        product: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, and the Product is not found, the local inventory removal request will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
            ),
          ),
        ),
        placeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. A list of place IDs to have their inventory deleted. At most 3000 place IDs are allowed per request.',
            ),
          ),
        ),
        removeTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the inventory deletions are issued. Used to prevent out-of-order updates and deletions on local inventory fields. If not provided, the internal system time will be used.',
            ),
          ),
        ),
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
      v.object({
        servingConfig: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        controlId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config - if id is not found a NOT_FOUND error is returned.',
            ),
          ),
        ),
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
      v.object({
        servingConfig: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        controlId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudRetailV2alphaServingConfigSchema),
}
