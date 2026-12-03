import { initTRPC } from '@trpc/server'
import { ActionCloneReceiptRuleSetRouter } from './action-clone-receipt-rule-set'
import { ActionCreateConfigurationSetRouter } from './action-create-configuration-set'
import { ActionCreateConfigurationSetEventDestinationRouter } from './action-create-configuration-set-event-destination'
import { ActionCreateConfigurationSetTrackingOptionsRouter } from './action-create-configuration-set-tracking-options'
import { ActionCreateCustomVerificationEmailTemplateRouter } from './action-create-custom-verification-email-template'
import { ActionCreateReceiptFilterRouter } from './action-create-receipt-filter'
import { ActionCreateReceiptRuleRouter } from './action-create-receipt-rule'
import { ActionCreateReceiptRuleSetRouter } from './action-create-receipt-rule-set'
import { ActionCreateTemplateRouter } from './action-create-template'
import { ActionDeleteConfigurationSetRouter } from './action-delete-configuration-set'
import { ActionDeleteConfigurationSetEventDestinationRouter } from './action-delete-configuration-set-event-destination'
import { ActionDeleteConfigurationSetTrackingOptionsRouter } from './action-delete-configuration-set-tracking-options'
import { ActionDeleteCustomVerificationEmailTemplateRouter } from './action-delete-custom-verification-email-template'
import { ActionDeleteIdentityRouter } from './action-delete-identity'
import { ActionDeleteIdentityPolicyRouter } from './action-delete-identity-policy'
import { ActionDeleteReceiptFilterRouter } from './action-delete-receipt-filter'
import { ActionDeleteReceiptRuleRouter } from './action-delete-receipt-rule'
import { ActionDeleteReceiptRuleSetRouter } from './action-delete-receipt-rule-set'
import { ActionDeleteTemplateRouter } from './action-delete-template'
import { ActionDeleteVerifiedEmailAddressRouter } from './action-delete-verified-email-address'
import { ActionDescribeActiveReceiptRuleSetRouter } from './action-describe-active-receipt-rule-set'
import { ActionDescribeConfigurationSetRouter } from './action-describe-configuration-set'
import { ActionDescribeReceiptRuleRouter } from './action-describe-receipt-rule'
import { ActionDescribeReceiptRuleSetRouter } from './action-describe-receipt-rule-set'
import { ActionGetAccountSendingEnabledRouter } from './action-get-account-sending-enabled'
import { ActionGetCustomVerificationEmailTemplateRouter } from './action-get-custom-verification-email-template'
import { ActionGetIdentityDkimAttributesRouter } from './action-get-identity-dkim-attributes'
import { ActionGetIdentityMailFromDomainAttributesRouter } from './action-get-identity-mail-from-domain-attributes'
import { ActionGetIdentityNotificationAttributesRouter } from './action-get-identity-notification-attributes'
import { ActionGetIdentityPoliciesRouter } from './action-get-identity-policies'
import { ActionGetIdentityVerificationAttributesRouter } from './action-get-identity-verification-attributes'
import { ActionGetSendQuotaRouter } from './action-get-send-quota'
import { ActionGetSendStatisticsRouter } from './action-get-send-statistics'
import { ActionGetTemplateRouter } from './action-get-template'
import { ActionListConfigurationSetsRouter } from './action-list-configuration-sets'
import { ActionListCustomVerificationEmailTemplatesRouter } from './action-list-custom-verification-email-templates'
import { ActionListIdentitiesRouter } from './action-list-identities'
import { ActionListIdentityPoliciesRouter } from './action-list-identity-policies'
import { ActionListReceiptFiltersRouter } from './action-list-receipt-filters'
import { ActionListReceiptRuleSetsRouter } from './action-list-receipt-rule-sets'
import { ActionListTemplatesRouter } from './action-list-templates'
import { ActionListVerifiedEmailAddressesRouter } from './action-list-verified-email-addresses'
import { ActionPutConfigurationSetDeliveryOptionsRouter } from './action-put-configuration-set-delivery-options'
import { ActionPutIdentityPolicyRouter } from './action-put-identity-policy'
import { ActionReorderReceiptRuleSetRouter } from './action-reorder-receipt-rule-set'
import { ActionSendBounceRouter } from './action-send-bounce'
import { ActionSendBulkTemplatedEmailRouter } from './action-send-bulk-templated-email'
import { ActionSendCustomVerificationEmailRouter } from './action-send-custom-verification-email'
import { ActionSendEmailRouter } from './action-send-email'
import { ActionSendRawEmailRouter } from './action-send-raw-email'
import { ActionSendTemplatedEmailRouter } from './action-send-templated-email'
import { ActionSetActiveReceiptRuleSetRouter } from './action-set-active-receipt-rule-set'
import { ActionSetIdentityDkimEnabledRouter } from './action-set-identity-dkim-enabled'
import { ActionSetIdentityFeedbackForwardingEnabledRouter } from './action-set-identity-feedback-forwarding-enabled'
import { ActionSetIdentityHeadersInNotificationsEnabledRouter } from './action-set-identity-headers-in-notifications-enabled'
import { ActionSetIdentityMailFromDomainRouter } from './action-set-identity-mail-from-domain'
import { ActionSetIdentityNotificationTopicRouter } from './action-set-identity-notification-topic'
import { ActionSetReceiptRulePositionRouter } from './action-set-receipt-rule-position'
import { ActionTestRenderTemplateRouter } from './action-test-render-template'
import { ActionUpdateAccountSendingEnabledRouter } from './action-update-account-sending-enabled'
import { ActionUpdateConfigurationSetEventDestinationRouter } from './action-update-configuration-set-event-destination'
import { ActionUpdateConfigurationSetReputationMetricsEnabledRouter } from './action-update-configuration-set-reputation-metrics-enabled'
import { ActionUpdateConfigurationSetSendingEnabledRouter } from './action-update-configuration-set-sending-enabled'
import { ActionUpdateConfigurationSetTrackingOptionsRouter } from './action-update-configuration-set-tracking-options'
import { ActionUpdateCustomVerificationEmailTemplateRouter } from './action-update-custom-verification-email-template'
import { ActionUpdateReceiptRuleRouter } from './action-update-receipt-rule'
import { ActionUpdateTemplateRouter } from './action-update-template'
import { ActionVerifyDomainDkimRouter } from './action-verify-domain-dkim'
import { ActionVerifyDomainIdentityRouter } from './action-verify-domain-identity'
import { ActionVerifyEmailAddressRouter } from './action-verify-email-address'
import { ActionVerifyEmailIdentityRouter } from './action-verify-email-identity'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionCloneReceiptRuleSet: ActionCloneReceiptRuleSetRouter,
  ActionCreateConfigurationSet: ActionCreateConfigurationSetRouter,
  ActionCreateConfigurationSetEventDestination: ActionCreateConfigurationSetEventDestinationRouter,
  ActionCreateConfigurationSetTrackingOptions: ActionCreateConfigurationSetTrackingOptionsRouter,
  ActionCreateCustomVerificationEmailTemplate: ActionCreateCustomVerificationEmailTemplateRouter,
  ActionCreateReceiptFilter: ActionCreateReceiptFilterRouter,
  ActionCreateReceiptRule: ActionCreateReceiptRuleRouter,
  ActionCreateReceiptRuleSet: ActionCreateReceiptRuleSetRouter,
  ActionCreateTemplate: ActionCreateTemplateRouter,
  ActionDeleteConfigurationSet: ActionDeleteConfigurationSetRouter,
  ActionDeleteConfigurationSetEventDestination: ActionDeleteConfigurationSetEventDestinationRouter,
  ActionDeleteConfigurationSetTrackingOptions: ActionDeleteConfigurationSetTrackingOptionsRouter,
  ActionDeleteCustomVerificationEmailTemplate: ActionDeleteCustomVerificationEmailTemplateRouter,
  ActionDeleteIdentity: ActionDeleteIdentityRouter,
  ActionDeleteIdentityPolicy: ActionDeleteIdentityPolicyRouter,
  ActionDeleteReceiptFilter: ActionDeleteReceiptFilterRouter,
  ActionDeleteReceiptRule: ActionDeleteReceiptRuleRouter,
  ActionDeleteReceiptRuleSet: ActionDeleteReceiptRuleSetRouter,
  ActionDeleteTemplate: ActionDeleteTemplateRouter,
  ActionDeleteVerifiedEmailAddress: ActionDeleteVerifiedEmailAddressRouter,
  ActionDescribeActiveReceiptRuleSet: ActionDescribeActiveReceiptRuleSetRouter,
  ActionDescribeConfigurationSet: ActionDescribeConfigurationSetRouter,
  ActionDescribeReceiptRule: ActionDescribeReceiptRuleRouter,
  ActionDescribeReceiptRuleSet: ActionDescribeReceiptRuleSetRouter,
  ActionGetAccountSendingEnabled: ActionGetAccountSendingEnabledRouter,
  ActionGetCustomVerificationEmailTemplate: ActionGetCustomVerificationEmailTemplateRouter,
  ActionGetIdentityDkimAttributes: ActionGetIdentityDkimAttributesRouter,
  ActionGetIdentityMailFromDomainAttributes: ActionGetIdentityMailFromDomainAttributesRouter,
  ActionGetIdentityNotificationAttributes: ActionGetIdentityNotificationAttributesRouter,
  ActionGetIdentityPolicies: ActionGetIdentityPoliciesRouter,
  ActionGetIdentityVerificationAttributes: ActionGetIdentityVerificationAttributesRouter,
  ActionGetSendQuota: ActionGetSendQuotaRouter,
  ActionGetSendStatistics: ActionGetSendStatisticsRouter,
  ActionGetTemplate: ActionGetTemplateRouter,
  ActionListConfigurationSets: ActionListConfigurationSetsRouter,
  ActionListCustomVerificationEmailTemplates: ActionListCustomVerificationEmailTemplatesRouter,
  ActionListIdentities: ActionListIdentitiesRouter,
  ActionListIdentityPolicies: ActionListIdentityPoliciesRouter,
  ActionListReceiptFilters: ActionListReceiptFiltersRouter,
  ActionListReceiptRuleSets: ActionListReceiptRuleSetsRouter,
  ActionListTemplates: ActionListTemplatesRouter,
  ActionListVerifiedEmailAddresses: ActionListVerifiedEmailAddressesRouter,
  ActionPutConfigurationSetDeliveryOptions: ActionPutConfigurationSetDeliveryOptionsRouter,
  ActionPutIdentityPolicy: ActionPutIdentityPolicyRouter,
  ActionReorderReceiptRuleSet: ActionReorderReceiptRuleSetRouter,
  ActionSendBounce: ActionSendBounceRouter,
  ActionSendBulkTemplatedEmail: ActionSendBulkTemplatedEmailRouter,
  ActionSendCustomVerificationEmail: ActionSendCustomVerificationEmailRouter,
  ActionSendEmail: ActionSendEmailRouter,
  ActionSendRawEmail: ActionSendRawEmailRouter,
  ActionSendTemplatedEmail: ActionSendTemplatedEmailRouter,
  ActionSetActiveReceiptRuleSet: ActionSetActiveReceiptRuleSetRouter,
  ActionSetIdentityDkimEnabled: ActionSetIdentityDkimEnabledRouter,
  ActionSetIdentityFeedbackForwardingEnabled: ActionSetIdentityFeedbackForwardingEnabledRouter,
  ActionSetIdentityHeadersInNotificationsEnabled:
    ActionSetIdentityHeadersInNotificationsEnabledRouter,
  ActionSetIdentityMailFromDomain: ActionSetIdentityMailFromDomainRouter,
  ActionSetIdentityNotificationTopic: ActionSetIdentityNotificationTopicRouter,
  ActionSetReceiptRulePosition: ActionSetReceiptRulePositionRouter,
  ActionTestRenderTemplate: ActionTestRenderTemplateRouter,
  ActionUpdateAccountSendingEnabled: ActionUpdateAccountSendingEnabledRouter,
  ActionUpdateConfigurationSetEventDestination: ActionUpdateConfigurationSetEventDestinationRouter,
  ActionUpdateConfigurationSetReputationMetricsEnabled:
    ActionUpdateConfigurationSetReputationMetricsEnabledRouter,
  ActionUpdateConfigurationSetSendingEnabled: ActionUpdateConfigurationSetSendingEnabledRouter,
  ActionUpdateConfigurationSetTrackingOptions: ActionUpdateConfigurationSetTrackingOptionsRouter,
  ActionUpdateCustomVerificationEmailTemplate: ActionUpdateCustomVerificationEmailTemplateRouter,
  ActionUpdateReceiptRule: ActionUpdateReceiptRuleRouter,
  ActionUpdateTemplate: ActionUpdateTemplateRouter,
  ActionVerifyDomainDkim: ActionVerifyDomainDkimRouter,
  ActionVerifyDomainIdentity: ActionVerifyDomainIdentityRouter,
  ActionVerifyEmailAddress: ActionVerifyEmailAddressRouter,
  ActionVerifyEmailIdentity: ActionVerifyEmailIdentityRouter,
})
