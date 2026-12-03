import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          cancelImmediately: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. If true, Google will cancel the subscription immediately, and may or may not (based on the contract) issue a prorated refund for the remainder of the billing cycle. Otherwise, Google defers the cancelation at renewal_time, and will not issue a refund.',
            }),
          ),
          cancellationReason: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Specifies the reason for the cancellation.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudPaymentsResellerSubscriptionV1CancelSubscriptionResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEntitle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudPaymentsResellerSubscriptionV1EntitleSubscriptionResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExtend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          extension: Schema.optionalKey(
            GoogleCloudPaymentsResellerSubscriptionV1ExtensionSchema.annotate({
              description:
                'Required. Specifies details of the extension. Currently, the duration of the extension must be exactly one billing cycle of the original subscription.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Restricted to 36 ASCII characters. A random UUID is recommended. The idempotency key for the request. The ID generation logic is controlled by the partner. request_id should be the same as on retries of the same request. A different request_id must be used for a extension of a different cycle. A random UUID is recommended.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudPaymentsResellerSubscriptionV1ExtendSubscriptionResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUndoCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudPaymentsResellerSubscriptionV1UndoCancelSubscriptionResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPromotionsFindEligible: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Specifies the filters for the promotion results. The syntax is defined in https://google.aip.dev/160 with the following caveats: - Only the following features are supported: - Logical operator `AND` - Comparison operator `=` (no wildcards `*`) - Traversal operator `.` - Has operator `:` (no wildcards `*`) - Only the following fields are supported: - `applicableProducts` - `regionCodes` - `youtubePayload.partnerEligibilityId` - `youtubePayload.postalCode` - Unless explicitly mentioned above, other features are not supported. Example: `applicableProducts:partners/partner1/products/product1 AND regionCodes:US AND youtubePayload.postalCode=94043 AND youtubePayload.partnerEligibilityId=eligibility-id`',
            }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Optional. The maximum number of promotions to return. The service may return fewer than this value. If unspecified, at most 50 products will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A page token, received from a previous `ListPromotions` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPromotions` must match the call that provided the page token.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          subscriptionId: Schema.optionalKey(Schema.String),
          cancellationDetails: Schema.optionalKey(
            GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.annotate(
              {
                description:
                  'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
                readOnly: true,
              },
            ),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. System generated timestamp when the subscription is created. UTC timezone.',
              readOnly: true,
            }),
          ),
          cycleEndTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
              readOnly: true,
            }),
          ),
          endUserEntitled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the subscription is entitled to the end user.',
              readOnly: true,
            }),
          ),
          freeTrialEndTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
              readOnly: true,
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(
              GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema,
            ).annotate({ description: 'Required. The line items of the subscription.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
            }),
          ),
          partnerUserToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
            }),
          ),
          processingState: Schema.optionalKey(
            Schema.Literals([
              'PROCESSING_STATE_UNSPECIFIED',
              'PROCESSING_STATE_CANCELLING',
              'PROCESSING_STATE_RECURRING',
            ]).annotate({
              description:
                'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
              readOnly: true,
            }),
          ),
          products: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
            }),
          ),
          promotionSpecs: Schema.optionalKey(
            Schema.Array(
              GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema,
            ).annotate({
              description:
                'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
            }),
          ),
          promotions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
            }),
          ),
          redirectUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
              readOnly: true,
            }),
          ),
          renewalTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
              readOnly: true,
            }),
          ),
          serviceLocation: Schema.optionalKey(
            GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.annotate({
              description:
                'Required. The location that the service is provided as indicated by the partner.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'STATE_CREATED',
              'STATE_ACTIVE',
              'STATE_CANCELLED',
              'STATE_IN_GRACE_PERIOD',
              'STATE_CANCEL_AT_END_OF_CYCLE',
              'STATE_SUSPENDED',
            ]).annotate({
              description:
                'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
              readOnly: true,
            }),
          ),
          upgradeDowngradeDetails: Schema.optionalKey(
            GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.annotate(
              {
                description:
                  'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
              },
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscriptionsProvision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          subscriptionId: Schema.optionalKey(Schema.String),
          cancellationDetails: Schema.optionalKey(
            GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema.annotate(
              {
                description:
                  'Output only. Describes the details of a cancelled subscription. Only applicable to subscription of state `STATE_CANCELLED`.',
                readOnly: true,
              },
            ),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. System generated timestamp when the subscription is created. UTC timezone.',
              readOnly: true,
            }),
          ),
          cycleEndTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time at which the subscription is expected to be extended, in ISO 8061 format. UTC timezone. For example: "2019-08-31T17:28:54.564Z"',
              readOnly: true,
            }),
          ),
          endUserEntitled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the subscription is entitled to the end user.',
              readOnly: true,
            }),
          ),
          freeTrialEndTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. End of the free trial period, in ISO 8061 format. For example, "2019-08-31T17:28:54.564Z". It will be set the same as createTime if no free trial promotion is specified.',
              readOnly: true,
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(
              GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema,
            ).annotate({ description: 'Required. The line items of the subscription.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Resource name of the subscription. It will have the format of "partners/{partner_id}/subscriptions/{subscription_id}". This is available for authorizeAddon, but otherwise is response only.',
            }),
          ),
          partnerUserToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Identifier of the end-user in partner’s system. The value is restricted to 63 ASCII characters at the maximum.',
            }),
          ),
          processingState: Schema.optionalKey(
            Schema.Literals([
              'PROCESSING_STATE_UNSPECIFIED',
              'PROCESSING_STATE_CANCELLING',
              'PROCESSING_STATE_RECURRING',
            ]).annotate({
              description:
                'Output only. Describes the processing state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
              readOnly: true,
            }),
          ),
          products: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Required. Deprecated: consider using `line_items` as the input. Required. Resource name that identifies the purchased products. The format will be 'partners/{partner_id}/products/{product_id}'.",
            }),
          ),
          promotionSpecs: Schema.optionalKey(
            Schema.Array(
              GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema,
            ).annotate({
              description:
                'Optional. Subscription-level promotions. Only free trial is supported on this level. It determines the first renewal time of the subscription to be the end of the free trial period. Specify the promotion resource name only when used as input.',
            }),
          ),
          promotions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Optional. Deprecated: consider using the top-level `promotion_specs` as the input. Optional. Resource name that identifies one or more promotions that can be applied on the product. A typical promotion for a subscription is Free trial. The format will be 'partners/{partner_id}/promotions/{promotion_id}'.",
            }),
          ),
          redirectUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The place where partners should redirect the end-user to after creation. This field might also be populated when creation failed. However, Partners should always prepare a default URL to redirect the user in case this field is empty.',
              readOnly: true,
            }),
          ),
          renewalTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time at which the subscription is expected to be renewed by Google - a new charge will be incurred and the service entitlement will be renewed. A non-immediate cancellation will take place at this time too, before which, the service entitlement for the end user will remain valid. UTC timezone in ISO 8061 format. For example: "2019-08-31T17:28:54.564Z"',
              readOnly: true,
            }),
          ),
          serviceLocation: Schema.optionalKey(
            GoogleCloudPaymentsResellerSubscriptionV1LocationSchema.annotate({
              description:
                'Required. The location that the service is provided as indicated by the partner.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'STATE_CREATED',
              'STATE_ACTIVE',
              'STATE_CANCELLED',
              'STATE_IN_GRACE_PERIOD',
              'STATE_CANCEL_AT_END_OF_CYCLE',
              'STATE_SUSPENDED',
            ]).annotate({
              description:
                'Output only. Describes the state of the subscription. See more details at [the lifecycle of a subscription](/payments/reseller/subscription/reference/index/Receive.Notifications#payments-subscription-lifecycle).',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. System generated timestamp when the subscription is most recently updated. UTC timezone.',
              readOnly: true,
            }),
          ),
          upgradeDowngradeDetails: Schema.optionalKey(
            GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema.annotate(
              {
                description:
                  'Optional. Details about the previous subscription that this new subscription upgrades/downgrades from. Only populated if this subscription is an upgrade/downgrade from another subscription.',
              },
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
