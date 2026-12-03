import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEntitle: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExtend: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        extension: GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema.meta({
          description:
            'Required. Specifies details of the extension. Currently, the duration of the extension must be exactly one billing cycle of the original subscription.',
        }).exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUndoCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProducts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPromotions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPromotionsFindEligible: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscriptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        subscriptionId: z.string().exactOptional(),
        cancellationDetails:
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.meta({
            description:
              'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
            readOnly: true,
          }).exactOptional(),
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
        serviceLocation: GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.meta({
          description:
            'Required. The location that the service is provided as indicated by the partner.',
        }).exactOptional(),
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
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.meta({
            description:
              'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
          }).exactOptional(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscriptionsProvision: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        subscriptionId: z.string().exactOptional(),
        cancellationDetails:
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.meta({
            description:
              'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
            readOnly: true,
          }).exactOptional(),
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
        serviceLocation: GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.meta({
          description:
            'Required. The location that the service is provided as indicated by the partner.',
        }).exactOptional(),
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
          GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.meta({
            description:
              'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
          }).exactOptional(),
      }),
    )
    .output(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
