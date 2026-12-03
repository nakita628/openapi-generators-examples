import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema,
  GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1LocationSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema,
  GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['partners'],
      description:
        'Used by partners to get a subscription by id. It should be called directly by the partner using service accounts.',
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
    .output(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
      tags: ['partners'],
      description:
        'Used by partners to cancel a subscription service either immediately or by the end of the current billing cycle for their customers. It should be called directly by the partner using service accounts.',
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
        cancelImmediately: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
            ),
          ),
        ),
        cancellationReason: v.optional(
          v.pipe(
            v.picklist([
              'CANCELLATION_REASON_UNSPECIFIED',
              'CANCELLATION_REASON_FRAUD',
              'CANCELLATION_REASON_REMORSE',
              'CANCELLATION_REASON_ACCIDENTAL_PURCHASE',
              'CANCELLATION_REASON_PAST_DUE',
              'CANCELLATION_REASON_ACCOUNT_CLOSED',
              'CANCELLATION_REASON_UPGRADE_DOWNGRADE',
              'CANCELLATION_REASON_USER_DELINQUENCY',
              'CANCELLATION_REASON_SYSTEM_ERROR',
              'CANCELLATION_REASON_OTHER',
            ]),
            v.description('Specifies the reason for the cancellation.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema),
  postV1NameEntitle: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:entitle',
      tags: ['partners'],
      description:
        'Used by partners to entitle a previously provisioned subscription to the current end user. The end user identity is inferred from the authorized credential of the request. This API must be authorized by the end user using OAuth.',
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
    .output(GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema),
  postV1NameExtend: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:extend',
      tags: ['partners'],
      description:
        '[Deprecated] New partners should be on auto-extend by default. Used by partners to extend a subscription service for their customers on an ongoing basis for the subscription to remain active and renewable. It should be called directly by the partner using service accounts.',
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
        extension: v.optional(GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema),
  postV1NameUndoCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:undoCancel',
      tags: ['partners'],
      description:
        'Used by partners to revoke the pending cancellation of a subscription, which is currently in `STATE_CANCEL_AT_END_OF_CYCLE` state. If the subscription is already cancelled, the request will fail. It should be called directly by the partner using service accounts.',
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
    .output(GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema),
  getV1ParentProducts: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/products',
      tags: ['partners'],
      description:
        'To retrieve the products that can be resold by the partner. It should be autenticated with a service account.',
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
    .output(GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema),
  getV1ParentPromotions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/promotions',
      tags: ['partners'],
      description:
        'To retrieve the promotions, such as free trial, that can be used by the partner. It should be autenticated with a service account.',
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
    .output(GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema),
  postV1ParentPromotionsFindEligible: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/promotions:findEligible',
      tags: ['partners'],
      description:
        'To find eligible promotions for the current user. The API requires user authorization via OAuth. The user is inferred from the authenticated OAuth credential.',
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
              'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema),
  postV1ParentSubscriptions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/subscriptions',
      tags: ['partners'],
      description:
        'Used by partners to create a subscription for their customers. The created subscription is associated with the end user inferred from the end user credentials. This API must be authorized by the end user using OAuth.',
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
        subscriptionId: v.optional(v.string()),
        cancellationDetails: v.optional(
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema,
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated timestamp when the subscription is created. UTC timezone.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        cycleEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        endUserEntitled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the subscription is entitled to the end user.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        freeTrialEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema),
            v.description('Required. The line items of the subscription.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
            ),
          ),
        ),
        partnerUserToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
            ),
          ),
        ),
        processingState: v.optional(
          v.pipe(
            v.picklist([
              'PROCESSING_STATE_UNSPECIFIED',
              'PROCESSING_STATE_CANCELLING',
              'PROCESSING_STATE_RECURRING',
            ]),
            v.description(
              'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        products: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
            ),
          ),
        ),
        promotionSpecs: v.optional(
          v.pipe(
            v.array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema),
            v.description(
              'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
            ),
          ),
        ),
        promotions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
            ),
          ),
        ),
        redirectUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        renewalTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        serviceLocation: v.optional(GoogleCloudPaymentsResellerSubscriptionV1LocationSchema),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_CREATED',
              'STATE_ACTIVE',
              'STATE_CANCELLED',
              'STATE_IN_GRACE_PERIOD',
              'STATE_CANCEL_AT_END_OF_CYCLE',
              'STATE_SUSPENDED',
            ]),
            v.description(
              'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        upgradeDowngradeDetails: v.optional(
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema,
        ),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
  postV1ParentSubscriptionsProvision: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/subscriptions:provision',
      tags: ['partners'],
      description:
        'Used by partners to provision a subscription for their customers. This creates a subscription without associating it with the end user account. EntitleSubscription must be called separately using OAuth in order for the end user account to be associated with the subscription. It should be called directly by the partner using service accounts.',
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
        subscriptionId: v.optional(v.string()),
        cancellationDetails: v.optional(
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema,
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated timestamp when the subscription is created. UTC timezone.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        cycleEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        endUserEntitled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the subscription is entitled to the end user.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        freeTrialEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema),
            v.description('Required. The line items of the subscription.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
            ),
          ),
        ),
        partnerUserToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
            ),
          ),
        ),
        processingState: v.optional(
          v.pipe(
            v.picklist([
              'PROCESSING_STATE_UNSPECIFIED',
              'PROCESSING_STATE_CANCELLING',
              'PROCESSING_STATE_RECURRING',
            ]),
            v.description(
              'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        products: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
            ),
          ),
        ),
        promotionSpecs: v.optional(
          v.pipe(
            v.array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema),
            v.description(
              'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
            ),
          ),
        ),
        promotions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
            ),
          ),
        ),
        redirectUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        renewalTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        serviceLocation: v.optional(GoogleCloudPaymentsResellerSubscriptionV1LocationSchema),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_CREATED',
              'STATE_ACTIVE',
              'STATE_CANCELLED',
              'STATE_IN_GRACE_PERIOD',
              'STATE_CANCEL_AT_END_OF_CYCLE',
              'STATE_SUSPENDED',
            ]),
            v.description(
              'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        upgradeDowngradeDetails: v.optional(
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema,
        ),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
}
