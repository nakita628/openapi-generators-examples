import { oc } from '@orpc/contract'
import * as z from 'zod'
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
        cancelImmediately: z
          .boolean()
          .meta({
            description:
              'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
          })
          .exactOptional(),
        cancellationReason: z
          .enum([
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
          ])
          .meta({ description: 'Specifies the reason for the cancellation.' })
          .exactOptional(),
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
        extension: GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema.exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
          })
          .exactOptional(),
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
              'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
          })
          .exactOptional(),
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
        subscriptionId: z.string().exactOptional(),
        cancellationDetails:
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. System generated timestamp when the subscription is created. UTC timezone.',
            readOnly: true,
          })
          .exactOptional(),
        cycleEndTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
            readOnly: true,
          })
          .exactOptional(),
        endUserEntitled: z
          .boolean()
          .meta({
            description: 'Output only. Indicates if the subscription is entitled to the end user.',
            readOnly: true,
          })
          .exactOptional(),
        freeTrialEndTime: z
          .string()
          .meta({
            description:
              'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
            readOnly: true,
          })
          .exactOptional(),
        lineItems: z
          .array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema)
          .meta({ description: 'Required. The line items of the subscription.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
          })
          .exactOptional(),
        partnerUserToken: z
          .string()
          .meta({
            description:
              'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
          })
          .exactOptional(),
        processingState: z
          .enum([
            'PROCESSING_STATE_UNSPECIFIED',
            'PROCESSING_STATE_CANCELLING',
            'PROCESSING_STATE_RECURRING',
          ])
          .meta({
            description:
              'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            readOnly: true,
          })
          .exactOptional(),
        products: z
          .array(z.string())
          .meta({
            description:
              "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
          })
          .exactOptional(),
        promotionSpecs: z
          .array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema)
          .meta({
            description:
              'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
          })
          .exactOptional(),
        promotions: z
          .array(z.string())
          .meta({
            description:
              "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
          })
          .exactOptional(),
        redirectUri: z
          .string()
          .meta({
            description:
              'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        renewalTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
            readOnly: true,
          })
          .exactOptional(),
        serviceLocation: GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_CREATED',
            'STATE_ACTIVE',
            'STATE_CANCELLED',
            'STATE_IN_GRACE_PERIOD',
            'STATE_CANCEL_AT_END_OF_CYCLE',
            'STATE_SUSPENDED',
          ])
          .meta({
            description:
              'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
            readOnly: true,
          })
          .exactOptional(),
        upgradeDowngradeDetails:
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.exactOptional(),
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
        subscriptionId: z.string().exactOptional(),
        cancellationDetails:
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. System generated timestamp when the subscription is created. UTC timezone.',
            readOnly: true,
          })
          .exactOptional(),
        cycleEndTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
            readOnly: true,
          })
          .exactOptional(),
        endUserEntitled: z
          .boolean()
          .meta({
            description: 'Output only. Indicates if the subscription is entitled to the end user.',
            readOnly: true,
          })
          .exactOptional(),
        freeTrialEndTime: z
          .string()
          .meta({
            description:
              'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
            readOnly: true,
          })
          .exactOptional(),
        lineItems: z
          .array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema)
          .meta({ description: 'Required. The line items of the subscription.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
          })
          .exactOptional(),
        partnerUserToken: z
          .string()
          .meta({
            description:
              'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
          })
          .exactOptional(),
        processingState: z
          .enum([
            'PROCESSING_STATE_UNSPECIFIED',
            'PROCESSING_STATE_CANCELLING',
            'PROCESSING_STATE_RECURRING',
          ])
          .meta({
            description:
              'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            readOnly: true,
          })
          .exactOptional(),
        products: z
          .array(z.string())
          .meta({
            description:
              "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
          })
          .exactOptional(),
        promotionSpecs: z
          .array(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema)
          .meta({
            description:
              'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
          })
          .exactOptional(),
        promotions: z
          .array(z.string())
          .meta({
            description:
              "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
          })
          .exactOptional(),
        redirectUri: z
          .string()
          .meta({
            description:
              'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
            readOnly: true,
          })
          .exactOptional(),
        renewalTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
            readOnly: true,
          })
          .exactOptional(),
        serviceLocation: GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_CREATED',
            'STATE_ACTIVE',
            'STATE_CANCELLED',
            'STATE_IN_GRACE_PERIOD',
            'STATE_CANCEL_AT_END_OF_CYCLE',
            'STATE_SUSPENDED',
          ])
          .meta({
            description:
              'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
            readOnly: true,
          })
          .exactOptional(),
        upgradeDowngradeDetails:
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema),
}
