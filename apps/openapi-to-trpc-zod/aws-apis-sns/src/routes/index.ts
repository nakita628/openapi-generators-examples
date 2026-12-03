import { initTRPC } from '@trpc/server'
import { ActionAddPermissionRouter } from './action-add-permission'
import { ActionCheckIfPhoneNumberIsOptedOutRouter } from './action-check-if-phone-number-is-opted-out'
import { ActionConfirmSubscriptionRouter } from './action-confirm-subscription'
import { ActionCreatePlatformApplicationRouter } from './action-create-platform-application'
import { ActionCreatePlatformEndpointRouter } from './action-create-platform-endpoint'
import { ActionCreateSMSSandboxPhoneNumberRouter } from './action-create-sms-sandbox-phone-number'
import { ActionCreateTopicRouter } from './action-create-topic'
import { ActionDeleteEndpointRouter } from './action-delete-endpoint'
import { ActionDeletePlatformApplicationRouter } from './action-delete-platform-application'
import { ActionDeleteSMSSandboxPhoneNumberRouter } from './action-delete-sms-sandbox-phone-number'
import { ActionDeleteTopicRouter } from './action-delete-topic'
import { ActionGetDataProtectionPolicyRouter } from './action-get-data-protection-policy'
import { ActionGetEndpointAttributesRouter } from './action-get-endpoint-attributes'
import { ActionGetPlatformApplicationAttributesRouter } from './action-get-platform-application-attributes'
import { ActionGetSMSAttributesRouter } from './action-get-sms-attributes'
import { ActionGetSMSSandboxAccountStatusRouter } from './action-get-sms-sandbox-account-status'
import { ActionGetSubscriptionAttributesRouter } from './action-get-subscription-attributes'
import { ActionGetTopicAttributesRouter } from './action-get-topic-attributes'
import { ActionListEndpointsByPlatformApplicationRouter } from './action-list-endpoints-by-platform-application'
import { ActionListOriginationNumbersRouter } from './action-list-origination-numbers'
import { ActionListPhoneNumbersOptedOutRouter } from './action-list-phone-numbers-opted-out'
import { ActionListPlatformApplicationsRouter } from './action-list-platform-applications'
import { ActionListSMSSandboxPhoneNumbersRouter } from './action-list-sms-sandbox-phone-numbers'
import { ActionListSubscriptionsRouter } from './action-list-subscriptions'
import { ActionListSubscriptionsByTopicRouter } from './action-list-subscriptions-by-topic'
import { ActionListTagsForResourceRouter } from './action-list-tags-for-resource'
import { ActionListTopicsRouter } from './action-list-topics'
import { ActionOptInPhoneNumberRouter } from './action-opt-in-phone-number'
import { ActionPublishRouter } from './action-publish'
import { ActionPublishBatchRouter } from './action-publish-batch'
import { ActionPutDataProtectionPolicyRouter } from './action-put-data-protection-policy'
import { ActionRemovePermissionRouter } from './action-remove-permission'
import { ActionSetEndpointAttributesRouter } from './action-set-endpoint-attributes'
import { ActionSetPlatformApplicationAttributesRouter } from './action-set-platform-application-attributes'
import { ActionSetSMSAttributesRouter } from './action-set-sms-attributes'
import { ActionSetSubscriptionAttributesRouter } from './action-set-subscription-attributes'
import { ActionSetTopicAttributesRouter } from './action-set-topic-attributes'
import { ActionSubscribeRouter } from './action-subscribe'
import { ActionTagResourceRouter } from './action-tag-resource'
import { ActionUnsubscribeRouter } from './action-unsubscribe'
import { ActionUntagResourceRouter } from './action-untag-resource'
import { ActionVerifySMSSandboxPhoneNumberRouter } from './action-verify-sms-sandbox-phone-number'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddPermission: ActionAddPermissionRouter,
  ActionCheckIfPhoneNumberIsOptedOut: ActionCheckIfPhoneNumberIsOptedOutRouter,
  ActionConfirmSubscription: ActionConfirmSubscriptionRouter,
  ActionCreatePlatformApplication: ActionCreatePlatformApplicationRouter,
  ActionCreatePlatformEndpoint: ActionCreatePlatformEndpointRouter,
  ActionCreateSMSSandboxPhoneNumber: ActionCreateSMSSandboxPhoneNumberRouter,
  ActionCreateTopic: ActionCreateTopicRouter,
  ActionDeleteEndpoint: ActionDeleteEndpointRouter,
  ActionDeletePlatformApplication: ActionDeletePlatformApplicationRouter,
  ActionDeleteSMSSandboxPhoneNumber: ActionDeleteSMSSandboxPhoneNumberRouter,
  ActionDeleteTopic: ActionDeleteTopicRouter,
  ActionGetDataProtectionPolicy: ActionGetDataProtectionPolicyRouter,
  ActionGetEndpointAttributes: ActionGetEndpointAttributesRouter,
  ActionGetPlatformApplicationAttributes: ActionGetPlatformApplicationAttributesRouter,
  ActionGetSMSAttributes: ActionGetSMSAttributesRouter,
  ActionGetSMSSandboxAccountStatus: ActionGetSMSSandboxAccountStatusRouter,
  ActionGetSubscriptionAttributes: ActionGetSubscriptionAttributesRouter,
  ActionGetTopicAttributes: ActionGetTopicAttributesRouter,
  ActionListEndpointsByPlatformApplication: ActionListEndpointsByPlatformApplicationRouter,
  ActionListOriginationNumbers: ActionListOriginationNumbersRouter,
  ActionListPhoneNumbersOptedOut: ActionListPhoneNumbersOptedOutRouter,
  ActionListPlatformApplications: ActionListPlatformApplicationsRouter,
  ActionListSMSSandboxPhoneNumbers: ActionListSMSSandboxPhoneNumbersRouter,
  ActionListSubscriptions: ActionListSubscriptionsRouter,
  ActionListSubscriptionsByTopic: ActionListSubscriptionsByTopicRouter,
  ActionListTagsForResource: ActionListTagsForResourceRouter,
  ActionListTopics: ActionListTopicsRouter,
  ActionOptInPhoneNumber: ActionOptInPhoneNumberRouter,
  ActionPublish: ActionPublishRouter,
  ActionPublishBatch: ActionPublishBatchRouter,
  ActionPutDataProtectionPolicy: ActionPutDataProtectionPolicyRouter,
  ActionRemovePermission: ActionRemovePermissionRouter,
  ActionSetEndpointAttributes: ActionSetEndpointAttributesRouter,
  ActionSetPlatformApplicationAttributes: ActionSetPlatformApplicationAttributesRouter,
  ActionSetSMSAttributes: ActionSetSMSAttributesRouter,
  ActionSetSubscriptionAttributes: ActionSetSubscriptionAttributesRouter,
  ActionSetTopicAttributes: ActionSetTopicAttributesRouter,
  ActionSubscribe: ActionSubscribeRouter,
  ActionTagResource: ActionTagResourceRouter,
  ActionUnsubscribe: ActionUnsubscribeRouter,
  ActionUntagResource: ActionUntagResourceRouter,
  ActionVerifySMSSandboxPhoneNumber: ActionVerifySMSSandboxPhoneNumberRouter,
})
