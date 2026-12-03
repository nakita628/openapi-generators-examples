import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddContactToSegmentResponseSuccessSchema,
  AttachmentSchema,
  AutomationConnectionSchema,
  AutomationRunSchema,
  AutomationSchema,
  AutomationStepSchema,
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  CancelAutomationRunResponseSchema,
  CancelBroadcastResponseSuccessSchema,
  ContactCreatedEventSchema,
  ContactDeletedEventSchema,
  ContactTopicsUpdatedEventSchema,
  ContactUpdatedEventSchema,
  CreateApiKeyRequestSchema,
  CreateApiKeyResponseSchema,
  CreateAudienceOptionsSchema,
  CreateAudienceResponseSuccessSchema,
  CreateAutomationRequestSchema,
  CreateAutomationResponseSchema,
  CreateBatchEmailsResponseSchema,
  CreateBroadcastOptionsSchema,
  CreateBroadcastResponseSuccessSchema,
  CreateContactImportResponseSuccessSchema,
  CreateContactOptionsSchema,
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  CreateContactResponseSuccessSchema,
  CreateDomainClaimRequestSchema,
  CreateDomainRequestSchema,
  CreateDomainResponseSchema,
  CreateEventRequestSchema,
  CreateEventResponseSchema,
  CreateInboxDraftResponseSuccessSchema,
  CreateInboxLabelResponseSuccessSchema,
  CreateInboxOptionsSchema,
  CreateInboxResponseSuccessSchema,
  CreateSegmentOptionsSchema,
  CreateSegmentResponseSuccessSchema,
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  CreateTemplateRequestSchema,
  CreateTemplateResponseSuccessSchema,
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteApiKeyResponseSchema,
  DeleteAutomationResponseSchema,
  DeleteDomainResponseSchema,
  DeleteWebhookResponseSchema,
  DomainCapabilitiesSchema,
  DomainClaimSchema,
  DomainCreatedEventSchema,
  DomainDeletedEventSchema,
  DomainSchema,
  DomainUpdatedEventSchema,
  DuplicateAutomationResponseSchema,
  DuplicateBroadcastResponseSuccessSchema,
  DuplicateTemplateResponseSuccessSchema,
  EmailBouncedEventSchema,
  EmailClickedEventSchema,
  EmailComplainedEventSchema,
  EmailDeliveredEventSchema,
  EmailDeliveryDelayedEventSchema,
  EmailFailedEventSchema,
  EmailOpenedEventSchema,
  EmailReceivedEventSchema,
  EmailScheduledEventSchema,
  EmailSchema,
  EmailSentEventSchema,
  EmailSuppressedEventSchema,
  EventSchema,
  ForwardInboxThreadEmailResponseSuccessSchema,
  GetAudienceResponseSuccessSchema,
  GetBroadcastResponseSuccessSchema,
  GetContactImportResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  GetContactResponseSuccessSchema,
  GetContactTopicsResponseSuccessSchema,
  GetEmailsMetricsResponseSchema,
  GetReceivedEmailResponseSchema,
  GetSegmentResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  GetUsageResponseSuccessSchema,
  GetWebhookEventResponseSchema,
  GetWebhookResponseSchema,
  InboxAgentSchema,
  InboxCreatedEventSchema,
  InboxDeletedEventSchema,
  InboxDraftAttachmentInputSchema,
  InboxDraftCreatedEventSchema,
  InboxDraftDeletedEventSchema,
  InboxDraftSchema,
  InboxDraftSentEventSchema,
  InboxDraftUpdatedEventSchema,
  InboxEmailReceivedEventSchema,
  InboxEmailSentEventSchema,
  InboxSchema,
  InboxThreadAssignedEventSchema,
  InboxThreadCreatedEventSchema,
  InboxThreadEmailSchema,
  InboxThreadFolderUpdatedEventSchema,
  InboxThreadLabelListSchema,
  InboxThreadLabelsUpdatedEventSchema,
  InboxThreadSummarySchema,
  InboxThreadUnassignedEventSchema,
  InboxUpdatedEventSchema,
  ListApiKeysResponseSchema,
  ListAttachmentsResponseSchema,
  ListAudiencesResponseSuccessSchema,
  ListAutomationRunsResponseSchema,
  ListAutomationsResponseSchema,
  ListBroadcastClickedLinksResponseSuccessSchema,
  ListBroadcastRecipientsResponseSuccessSchema,
  ListBroadcastsResponseSuccessSchema,
  ListContactImportsResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  ListContactSegmentsResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  ListDomainsResponseSchema,
  ListEmailsResponseSchema,
  ListEventsResponseSchema,
  ListInboxDraftsResponseSuccessSchema,
  ListInboxLabelsResponseSuccessSchema,
  ListInboxThreadEmailsResponseSuccessSchema,
  ListInboxThreadsResponseSuccessSchema,
  ListInboxesResponseSuccessSchema,
  ListLogsResponseSchema,
  ListOAuthGrantsResponseSchema,
  ListReceivedEmailsResponseSchema,
  ListSegmentsResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
  ListTemplatesResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  ListWebhookEventAttemptsResponseSchema,
  ListWebhookEventsResponseSchema,
  ListWebhooksResponseSchema,
  LogSchema,
  PatchAutomationResponseSchema,
  PublishTemplateResponseSuccessSchema,
  RemoveAudienceResponseSuccessSchema,
  RemoveBroadcastResponseSuccessSchema,
  RemoveContactFromSegmentResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
  RemoveContactResponseSuccessSchema,
  RemoveEventResponseSchema,
  RemoveInboxDraftResponseSuccessSchema,
  RemoveInboxLabelResponseSuccessSchema,
  RemoveInboxResponseSuccessSchema,
  RemoveInboxThreadResponseSuccessSchema,
  RemoveSegmentResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
  RemoveTemplateResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
  ReplayWebhookEventResponseSchema,
  ReplyInboxThreadEmailResponseSuccessSchema,
  RetrievedAttachmentSchema,
  RevokeOAuthGrantResponseSchema,
  RotateWebhookSigningSecretResponseSchema,
  SearchInboxThreadsResponseSuccessSchema,
  SendBroadcastResponseSuccessSchema,
  SendEmailRequestSchema,
  SendEmailResponseSchema,
  SendEventRequestSchema,
  SendEventResponseSchema,
  SendInboxDraftResponseSuccessSchema,
  ShareEmailResponseSchema,
  StopAutomationResponseSchema,
  SuppressionAddedEventSchema,
  SuppressionRemovedEventSchema,
  TemplateSchema,
  TemplateVariableInputSchema,
  TopicCreatedEventSchema,
  TopicDeletedEventSchema,
  TopicUpdatedEventSchema,
  UpdateApiKeyResponseSchema,
  UpdateBroadcastResponseSuccessSchema,
  UpdateContactPropertyResponseSuccessSchema,
  UpdateContactResponseSuccessSchema,
  UpdateContactTopicsResponseSuccessSchema,
  UpdateDomainResponseSuccessSchema,
  UpdateEmailOptionsSchema,
  UpdateEventResponseSchema,
  UpdateInboxAgentResponseSuccessSchema,
  UpdateInboxDraftResponseSuccessSchema,
  UpdateInboxLabelResponseSuccessSchema,
  UpdateInboxResponseSuccessSchema,
  UpdateSegmentResponseSuccessSchema,
  UpdateTemplateResponseSuccessSchema,
  UpdateTopicResponseSuccessSchema,
  UpdateWebhookResponseSchema,
  VerifyDomainResponseSchema,
} from './components'

export const contract = {
  getEmails: oc
    .route({
      method: 'GET',
      path: '/emails',
      tags: ['Emails'],
      summary: 'Retrieve a list of emails',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListEmailsResponseSchema),
  postEmails: oc
    .route({ method: 'POST', path: '/emails', tags: ['Emails'], summary: 'Send an email' })
    .input(SendEmailRequestSchema)
    .output(SendEmailResponseSchema),
  getEmailsEmailId: oc
    .route({
      method: 'GET',
      path: '/emails/{email_id}',
      tags: ['Emails'],
      summary: 'Retrieve a single email',
    })
    .input(v.object({ email_id: v.string() }))
    .output(EmailSchema),
  patchEmailsEmailId: oc
    .route({
      method: 'PATCH',
      path: '/emails/{email_id}',
      tags: ['Emails'],
      summary: 'Update a single email',
    })
    .input(v.object({ email_id: v.string() }))
    .output(UpdateEmailOptionsSchema),
  postEmailsEmailIdCancel: oc
    .route({
      method: 'POST',
      path: '/emails/{email_id}/cancel',
      tags: ['Emails'],
      summary: 'Cancel the schedule of the e-mail.',
    })
    .input(v.object({ email_id: v.string() }))
    .output(EmailSchema),
  postEmailsEmailIdShare: oc
    .route({
      method: 'POST',
      path: '/emails/{email_id}/share',
      tags: ['Emails'],
      summary: 'Create a shareable link for a sent or received email.',
    })
    .input(
      v.object({
        email_id: v.string(),
        expires_in: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
            ),
          ),
        ),
      }),
    )
    .output(ShareEmailResponseSchema),
  postEmailsBatch: oc
    .route({
      method: 'POST',
      path: '/emails/batch',
      tags: ['Emails'],
      summary: 'Trigger up to 100 batch emails at once.',
    })
    .input(v.array(SendEmailRequestSchema))
    .output(CreateBatchEmailsResponseSchema),
  getEmailsEmailIdAttachments: oc
    .route({
      method: 'GET',
      path: '/emails/{email_id}/attachments',
      tags: ['Emails'],
      summary: 'Retrieve a list of attachments for a sent email',
    })
    .input(
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(ListAttachmentsResponseSchema),
  getEmailsEmailIdAttachmentsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/emails/{email_id}/attachments/{attachment_id}',
      tags: ['Emails'],
      summary: 'Retrieve a single attachment for a sent email',
    })
    .input(
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RetrievedAttachmentSchema),
  getEmailsReceiving: oc
    .route({
      method: 'GET',
      path: '/emails/receiving',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a list of received emails',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(20),
          ),
        ),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    )
    .output(ListReceivedEmailsResponseSchema),
  getEmailsReceivingEmailId: oc
    .route({
      method: 'GET',
      path: '/emails/receiving/{email_id}',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a single received email',
    })
    .input(
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetReceivedEmailResponseSchema),
  getEmailsReceivingEmailIdAttachments: oc
    .route({
      method: 'GET',
      path: '/emails/receiving/{email_id}/attachments',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a list of attachments for a received email',
    })
    .input(
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(ListAttachmentsResponseSchema),
  getEmailsReceivingEmailIdAttachmentsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/emails/receiving/{email_id}/attachments/{attachment_id}',
      tags: ['Receiving Emails'],
      summary: 'Retrieve a single attachment for a received email',
    })
    .input(
      v.object({
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RetrievedAttachmentSchema),
  getEmailsMetrics: oc
    .route({
      method: 'GET',
      path: '/emails/metrics',
      tags: ['Emails'],
      summary: 'Retrieve account-level email metrics',
    })
    .input(
      v.object({
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        timezone: v.optional(v.optional(v.string(), 'UTC')),
        granularity: v.optional(
          v.optional(v.picklist(['hourly', 'daily', 'weekly', 'monthly']), 'daily'),
        ),
        metrics: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'received',
                'delivered',
                'complained',
                'suppressed',
                'bounced',
                'bounced_transient',
                'bounced_permanent',
                'bounced_undetermined',
                'opened',
                'clicked',
                'unsubscribed',
                'delivery_delayed',
                'failed',
                'sent',
                'unique_opened',
                'unique_clicked',
                'delivery_rate',
                'open_rate',
                'click_rate',
                'bounce_rate',
                'complaint_rate',
                'unsubscribe_rate',
              ]),
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['period', 'domain', 'email', 'broadcast'])),
          ),
        ),
        domain_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        email_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        broadcast_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
      }),
    )
    .output(GetEmailsMetricsResponseSchema),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      tags: ['Domains'],
      summary: 'Retrieve a list of domains',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListDomainsResponseSchema),
  postDomains: oc
    .route({
      method: 'POST',
      path: '/domains',
      tags: ['Domains'],
      summary: 'Create a new domain',
      successStatus: 201,
    })
    .input(CreateDomainRequestSchema)
    .output(CreateDomainResponseSchema),
  getDomainsDomainId: oc
    .route({
      method: 'GET',
      path: '/domains/{domain_id}',
      tags: ['Domains'],
      summary: 'Retrieve a single domain',
    })
    .input(v.object({ domain_id: v.string() }))
    .output(DomainSchema),
  deleteDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/domains/{domain_id}',
      tags: ['Domains'],
      summary: 'Remove an existing domain',
    })
    .input(v.object({ domain_id: v.string() }))
    .output(DeleteDomainResponseSchema),
  patchDomainsDomainId: oc
    .route({
      method: 'PATCH',
      path: '/domains/{domain_id}',
      tags: ['Domains'],
      summary: 'Update an existing domain',
    })
    .input(
      v.object({
        domain_id: v.string(),
        open_tracking: v.optional(
          v.pipe(v.boolean(), v.description('Track the open rate of each email.')),
        ),
        click_tracking: v.optional(
          v.pipe(v.boolean(), v.description('Track clicks within the body of each HTML email.')),
        ),
        tls: v.optional(
          v.pipe(
            v.optional(v.picklist(['opportunistic', 'enforced']), 'opportunistic'),
            v.description('enforced | opportunistic.'),
          ),
        ),
        capabilities: v.optional(DomainCapabilitiesSchema),
        tracking_subdomain: v.optional(
          v.pipe(v.string(), v.description('The subdomain to use for click and open tracking.')),
        ),
      }),
    )
    .output(UpdateDomainResponseSuccessSchema),
  postDomainsDomainIdVerify: oc
    .route({
      method: 'POST',
      path: '/domains/{domain_id}/verify',
      tags: ['Domains'],
      summary: 'Verify an existing domain',
      description:
        "Triggers verification of the domain's DNS records including DKIM, SPF, and the tracking CNAME (if a tracking subdomain is configured). Pass `scope` to limit the check to specific records.",
    })
    .input(
      v.object({
        domain_id: v.string(),
        scope: v.optional(
          v.pipe(
            v.array(v.literal('forge')),
            v.description(
              'Limit the check to specific records. The only supported value is `forge`: only the Forge record is checked, and the other records keep their current status. Requires Forge to be enabled on the domain, otherwise the endpoint responds with a `forge_not_enabled` error. When omitted, all records are checked.',
            ),
          ),
        ),
      }),
    )
    .output(VerifyDomainResponseSchema),
  postDomainsDomainIdForge: oc
    .route({
      method: 'POST',
      path: '/domains/{domain_id}/forge',
      tags: ['Domains'],
      summary: 'Enable Forge for a domain',
      description:
        'Put a domain\'s sending on Resend Forge. The domain must be a sending domain: receive-only domains, domains on a dedicated IP, and domains with legacy DKIM get a `forge_unavailable` error. The response includes the DNS record Forge needs. Add it to your DNS and call the verify domain endpoint with `scope: ["forge"]`, then poll the retrieve domain endpoint until the Forge record\'s `status` is `verified`. The domain keeps sending through its current records while the Forge record verifies, so there is no interruption. Calling this endpoint again just returns the current state.',
    })
    .input(
      v.object({
        domain_id: v.string(),
        custom_return_path: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/),
              v.minCodePoints(2),
              v.maxCodePoints(63),
            ),
            v.description(
              "The subdomain for the Forge Return-Path address, for example `forge` on `example.com` produces a `CNAME` record for `forge.example.com`. It must start with a letter, end with a letter or digit, and contain only letters, digits, and hyphens, and is stored lowercased. When omitted, Resend picks a subdomain that is free in your DNS. It is set once, when Forge is enabled, and cannot be changed afterwards. It cannot equal the domain's return path on the legacy engine, and the chosen host must not already have DNS records.",
            ),
          ),
        ),
      }),
    )
    .output(DomainSchema),
  postDomainsClaim: oc
    .route({
      method: 'POST',
      path: '/domains/claim',
      tags: ['Domains'],
      summary: 'Claim a domain',
      description:
        "Start a claim for a domain that another Resend account has already verified. The domain is recreated under your account with fresh DKIM keys, so the previous account's DNS records cannot be reused. Returns a TXT record to add to your DNS to prove ownership. Uses the same request body as creating a domain.",
      successDescription: 'An identical pending claim already existed and was returned unchanged.',
    })
    .input(CreateDomainClaimRequestSchema)
    .output(DomainClaimSchema),
  getDomainsDomainIdClaim: oc
    .route({
      method: 'GET',
      path: '/domains/{domain_id}/claim',
      tags: ['Domains'],
      summary: 'Retrieve a domain claim',
      description: 'Retrieve the latest claim for the placeholder domain created by the claim.',
    })
    .input(v.object({ domain_id: v.string() }))
    .output(DomainClaimSchema),
  postDomainsDomainIdClaimVerify: oc
    .route({
      method: 'POST',
      path: '/domains/{domain_id}/claim/verify',
      tags: ['Domains'],
      summary: 'Verify a domain claim',
      description:
        'Trigger asynchronous DNS verification and ownership transfer for a domain claim. The claim stays `pending` while verification runs; poll the retrieve endpoint for status. Once `completed`, the transferred domain has new DKIM records that must be added to DNS and verified via the standard domain verify endpoint.',
    })
    .input(v.object({ domain_id: v.string() }))
    .output(DomainClaimSchema),
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api-keys',
      tags: ['API Keys'],
      summary: 'Retrieve a list of API keys',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListApiKeysResponseSchema),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api-keys',
      tags: ['API Keys'],
      summary: 'Create a new API key',
      successStatus: 201,
    })
    .input(CreateApiKeyRequestSchema)
    .output(CreateApiKeyResponseSchema),
  deleteApiKeysApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Remove an existing API key',
    })
    .input(v.object({ api_key_id: v.string() }))
    .output(DeleteApiKeyResponseSchema),
  patchApiKeysApiKeyId: oc
    .route({
      method: 'PATCH',
      path: '/api-keys/{api_key_id}',
      tags: ['API Keys'],
      summary: 'Update an existing API key',
    })
    .input(
      v.object({
        api_key_id: v.string(),
        name: v.pipe(v.string(), v.description('The API key name.')),
      }),
    )
    .output(UpdateApiKeyResponseSchema),
  getOauthGrants: oc
    .route({
      method: 'GET',
      path: '/oauth/grants',
      tags: ['OAuth'],
      summary: 'Retrieve a list of OAuth grants',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListOAuthGrantsResponseSchema),
  deleteOauthGrantsOauthGrantId: oc
    .route({
      method: 'DELETE',
      path: '/oauth/grants/{oauth_grant_id}',
      tags: ['OAuth'],
      summary: 'Revoke an OAuth grant',
    })
    .input(v.object({ oauth_grant_id: v.string() }))
    .output(RevokeOAuthGrantResponseSchema),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      summary: 'Retrieve a list of templates',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListTemplatesResponseSuccessSchema),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      summary: 'Create a template',
      successStatus: 201,
    })
    .input(CreateTemplateRequestSchema)
    .output(CreateTemplateResponseSuccessSchema),
  getTemplatesId: oc
    .route({
      method: 'GET',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Retrieve a single template',
    })
    .input(v.object({ id: v.string() }))
    .output(TemplateSchema),
  deleteTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Remove an existing template',
    })
    .input(v.object({ id: v.string() }))
    .output(RemoveTemplateResponseSuccessSchema),
  patchTemplatesId: oc
    .route({
      method: 'PATCH',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Update an existing template',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the template.'))),
        alias: v.optional(v.pipe(v.string(), v.description('The alias of the template.'))),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
            ),
          ),
        ),
        subject: v.optional(v.pipe(v.string(), v.description('Email subject.'))),
        reply_to: v.optional(
          v.pipe(v.array(v.string()), v.description('Reply-to email addresses.')),
        ),
        html: v.optional(v.pipe(v.string(), v.description('The HTML version of the template.'))),
        text: v.optional(
          v.pipe(v.string(), v.description('The plain text version of the template.')),
        ),
        variables: v.optional(v.array(TemplateVariableInputSchema)),
      }),
    )
    .output(UpdateTemplateResponseSuccessSchema),
  postTemplatesIdPublish: oc
    .route({
      method: 'POST',
      path: '/templates/{id}/publish',
      tags: ['Templates'],
      summary: 'Publish a template',
    })
    .input(v.object({ id: v.string() }))
    .output(PublishTemplateResponseSuccessSchema),
  postTemplatesIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/templates/{id}/duplicate',
      tags: ['Templates'],
      summary: 'Duplicate a template',
    })
    .input(v.object({ id: v.string() }))
    .output(DuplicateTemplateResponseSuccessSchema),
  getAudiences: oc
    .route({
      method: 'GET',
      path: '/audiences',
      tags: ['Audiences'],
      summary: 'Retrieve a list of audiences',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      deprecated: true,
    })
    .output(ListAudiencesResponseSuccessSchema),
  postAudiences: oc
    .route({
      method: 'POST',
      path: '/audiences',
      tags: ['Audiences'],
      summary: 'Create a list of contacts',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      deprecated: true,
      successStatus: 201,
    })
    .input(CreateAudienceOptionsSchema)
    .output(CreateAudienceResponseSuccessSchema),
  getAudiencesId: oc
    .route({
      method: 'GET',
      path: '/audiences/{id}',
      tags: ['Audiences'],
      summary: 'Retrieve a single audience',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      deprecated: true,
    })
    .input(v.object({ id: v.string() }))
    .output(GetAudienceResponseSuccessSchema),
  deleteAudiencesId: oc
    .route({
      method: 'DELETE',
      path: '/audiences/{id}',
      tags: ['Audiences'],
      summary: 'Remove an existing audience',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      deprecated: true,
    })
    .input(v.object({ id: v.string() }))
    .output(RemoveAudienceResponseSuccessSchema),
  getContacts: oc
    .route({
      method: 'GET',
      path: '/contacts',
      tags: ['Contacts'],
      summary: 'Retrieve a list of contacts',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListContactsResponseSuccessSchema),
  postContacts: oc
    .route({
      method: 'POST',
      path: '/contacts',
      tags: ['Contacts'],
      summary: 'Create a new contact',
      successStatus: 201,
    })
    .input(CreateContactOptionsSchema)
    .output(CreateContactResponseSuccessSchema),
  getContactsImports: oc
    .route({
      method: 'GET',
      path: '/contacts/imports',
      tags: ['Contacts'],
      summary: 'Retrieve a list of contact imports',
    })
    .input(
      v.object({
        status: v.optional(v.picklist(['queued', 'in_progress', 'completed', 'failed'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListContactImportsResponseSuccessSchema),
  postContactsImports: oc
    .route({
      method: 'POST',
      path: '/contacts/imports',
      tags: ['Contacts'],
      summary: 'Create a contact import',
      successStatus: 201,
    })
    .output(CreateContactImportResponseSuccessSchema),
  getContactsImportsId: oc
    .route({
      method: 'GET',
      path: '/contacts/imports/{id}',
      tags: ['Contacts'],
      summary: 'Retrieve a single contact import',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetContactImportResponseSuccessSchema),
  getContactsId: oc
    .route({
      method: 'GET',
      path: '/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Retrieve a single contact by ID or email',
    })
    .input(v.object({ id: v.string() }))
    .output(GetContactResponseSuccessSchema),
  deleteContactsId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Remove an existing contact by ID or email',
    })
    .input(v.object({ id: v.string() }))
    .output(RemoveContactResponseSuccessSchema),
  patchContactsId: oc
    .route({
      method: 'PATCH',
      path: '/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Update a single contact by ID or email',
    })
    .input(
      v.object({
        id: v.string(),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email address of the contact.'),
            v.metadata({ examples: ['steve.wozniak@gmail.com'] }),
          ),
        ),
        first_name: v.optional(
          v.pipe(
            v.string(),
            v.description('First name of the contact.'),
            v.metadata({ examples: ['Steve'] }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Last name of the contact.'),
            v.metadata({ examples: ['Wozniak'] }),
          ),
        ),
        unsubscribed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.nullable(v.union([v.string(), v.number(), v.boolean()]))),
            v.description('A map of custom property keys and values to update.'),
          ),
        ),
      }),
    )
    .output(UpdateContactResponseSuccessSchema),
  getBroadcasts: oc
    .route({
      method: 'GET',
      path: '/broadcasts',
      tags: ['Broadcasts'],
      summary: 'Retrieve a list of broadcasts',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListBroadcastsResponseSuccessSchema),
  postBroadcasts: oc
    .route({
      method: 'POST',
      path: '/broadcasts',
      tags: ['Broadcasts'],
      summary: 'Create a broadcast',
      successStatus: 201,
    })
    .input(CreateBroadcastOptionsSchema)
    .output(CreateBroadcastResponseSuccessSchema),
  getBroadcastsId: oc
    .route({
      method: 'GET',
      path: '/broadcasts/{id}',
      tags: ['Broadcasts'],
      summary: 'Retrieve a single broadcast',
    })
    .input(v.object({ id: v.string() }))
    .output(GetBroadcastResponseSuccessSchema),
  deleteBroadcastsId: oc
    .route({
      method: 'DELETE',
      path: '/broadcasts/{id}',
      tags: ['Broadcasts'],
      summary: 'Remove an existing broadcast that is in the draft status',
    })
    .input(v.object({ id: v.string() }))
    .output(RemoveBroadcastResponseSuccessSchema),
  patchBroadcastsId: oc
    .route({
      method: 'PATCH',
      path: '/broadcasts/{id}',
      tags: ['Broadcasts'],
      summary: 'Update an existing broadcast',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Name of the broadcast.'))),
        audience_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        segment_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the segment this broadcast will be sent to.'),
          ),
        ),
        from: v.optional(v.pipe(v.string(), v.description('The email address of the sender.'))),
        subject: v.optional(v.pipe(v.string(), v.description('The subject line of the email.'))),
        reply_to: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The email addresses to which replies should be sent.'),
          ),
        ),
        preview_text: v.optional(
          v.pipe(v.string(), v.description('The preview text of the email.')),
        ),
        html: v.optional(v.pipe(v.string(), v.description('The HTML version of the message.'))),
        text: v.optional(
          v.pipe(v.string(), v.description('The plain text version of the message.')),
        ),
        topic_id: v.optional(
          v.pipe(v.string(), v.description('The topic ID that the broadcast will be scoped to.')),
        ),
      }),
    )
    .output(UpdateBroadcastResponseSuccessSchema),
  postBroadcastsIdSend: oc
    .route({
      method: 'POST',
      path: '/broadcasts/{id}/send',
      tags: ['Broadcasts'],
      summary: 'Send or schedule a broadcast',
    })
    .input(
      v.object({
        id: v.string(),
        scheduled_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Schedule email to be sent later. The date should be in ISO 8601 format.',
            ),
          ),
        ),
      }),
    )
    .output(SendBroadcastResponseSuccessSchema),
  postBroadcastsIdCancel: oc
    .route({
      method: 'POST',
      path: '/broadcasts/{id}/cancel',
      tags: ['Broadcasts'],
      summary: 'Cancel a broadcast',
      description:
        'Cancels a broadcast that is queued or scheduled. Canceling a queued broadcast stops it mid-send; emails already sent are not affected, but no further emails will go out.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CancelBroadcastResponseSuccessSchema),
  postBroadcastsIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/broadcasts/{id}/duplicate',
      tags: ['Broadcasts'],
      summary: 'Duplicate a broadcast',
      description:
        'Creates a new draft broadcast with the same segment, topic, sender, subject, reply-to, preview text, and content as the source. The copy is named after the source with " (copy)" appended, truncated to 70 characters.',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DuplicateBroadcastResponseSuccessSchema),
  getBroadcastsIdRecipients: oc
    .route({
      method: 'GET',
      path: '/broadcasts/{id}/recipients',
      tags: ['Broadcasts'],
      summary: 'Retrieve broadcast recipients',
      description:
        'Retrieve the recipients of a broadcast for a given event type, such as who opened, clicked, or bounced.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        type: v.picklist([
          'sent',
          'delivered',
          'opened',
          'clicked',
          'bounced',
          'complained',
          'unsubscribed',
          'suppressed',
        ]),
        email: v.optional(v.string()),
        bounce_type: v.optional(v.picklist(['permanent', 'transient', 'undetermined'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListBroadcastRecipientsResponseSuccessSchema),
  getBroadcastsIdClickedLinks: oc
    .route({
      method: 'GET',
      path: '/broadcasts/{id}/clicked-links',
      tags: ['Broadcasts'],
      summary: "Retrieve a broadcast's clicked links",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListBroadcastClickedLinksResponseSuccessSchema),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhooks',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(ListWebhooksResponseSchema),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a new webhook',
      successStatus: 201,
    })
    .input(CreateWebhookRequestSchema)
    .output(CreateWebhookResponseSchema),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Retrieve a single webhook',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetWebhookResponseSchema),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Remove an existing webhook',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DeleteWebhookResponseSchema),
  patchWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Update an existing webhook',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        endpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL where webhook events will be sent.'),
            v.metadata({ examples: ['https://webhook.example.com/new-handler'] }),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1)),
            v.description('Array of event types to subscribe to.'),
            v.metadata({ examples: [['email.sent', 'email.delivered']] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('The status of the webhook.'),
            v.metadata({ examples: ['enabled'] }),
          ),
        ),
      }),
    )
    .output(UpdateWebhookResponseSchema),
  postWebhooksWebhookIdSigningSecretRotate: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhook_id}/signing-secret/rotate',
      tags: ['Webhooks'],
      summary: 'Rotate a webhook signing secret',
      description:
        'Generates a new signing secret for the webhook and returns it. Payloads delivered after the rotation are signed with the new secret. The previous secret keeps verifying payloads for 24 hours, so both secrets are accepted during that window. A webhook that does not exist or was removed returns a 404 not_found.',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RotateWebhookSigningSecretResponseSchema),
  getWebhooksWebhookIdEvents: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}/events',
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhook events',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(ListWebhookEventsResponseSchema),
  getWebhooksWebhookIdEventsEventId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}/events/{event_id}',
      tags: ['Webhooks'],
      summary: 'Retrieve a single webhook event',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        event_id: v.string(),
      }),
    )
    .output(GetWebhookEventResponseSchema),
  postWebhooksWebhookIdEventsEventIdReplay: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhook_id}/events/{event_id}/replay',
      tags: ['Webhooks'],
      summary: 'Replay a webhook event',
      description:
        'Queues one more delivery of the event to the webhook. The event must be retrievable through the get event endpoint and the webhook must be enabled; a disabled webhook returns a 422 validation_error. A manual replay does not schedule automatic retries.',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        event_id: v.string(),
      }),
    )
    .output(ReplayWebhookEventResponseSchema),
  getWebhooksWebhookIdEventsEventIdAttempts: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}/events/{event_id}/attempts',
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhook event attempts',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        event_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(ListWebhookEventAttemptsResponseSchema),
  getSegments: oc
    .route({
      method: 'GET',
      path: '/segments',
      tags: ['Segments'],
      summary: 'Retrieve a list of segments',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListSegmentsResponseSuccessSchema),
  postSegments: oc
    .route({
      method: 'POST',
      path: '/segments',
      tags: ['Segments'],
      summary: 'Create a new segment',
      successStatus: 201,
    })
    .input(CreateSegmentOptionsSchema)
    .output(CreateSegmentResponseSuccessSchema),
  getSegmentsId: oc
    .route({
      method: 'GET',
      path: '/segments/{id}',
      tags: ['Segments'],
      summary: 'Retrieve a single segment',
    })
    .input(v.object({ id: v.string() }))
    .output(GetSegmentResponseSuccessSchema),
  deleteSegmentsId: oc
    .route({
      method: 'DELETE',
      path: '/segments/{id}',
      tags: ['Segments'],
      summary: 'Remove an existing segment',
    })
    .input(v.object({ id: v.string() }))
    .output(RemoveSegmentResponseSuccessSchema),
  patchSegmentsId: oc
    .route({
      method: 'PATCH',
      path: '/segments/{id}',
      tags: ['Segments'],
      summary: 'Update an existing segment',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('The name of the segment.')),
      }),
    )
    .output(UpdateSegmentResponseSuccessSchema),
  getSegmentsIdContacts: oc
    .route({
      method: 'GET',
      path: '/segments/{id}/contacts',
      tags: ['Segments'],
      summary: 'Retrieve a list of contacts in a segment',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListContactsResponseSuccessSchema),
  getTopics: oc
    .route({
      method: 'GET',
      path: '/topics',
      tags: ['Topics'],
      summary: 'Retrieve a list of topics',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListTopicsResponseSuccessSchema),
  postTopics: oc
    .route({
      method: 'POST',
      path: '/topics',
      tags: ['Topics'],
      summary: 'Create a new topic',
      successStatus: 201,
    })
    .input(CreateTopicOptionsSchema)
    .output(CreateTopicResponseSuccessSchema),
  getTopicsId: oc
    .route({
      method: 'GET',
      path: '/topics/{id}',
      tags: ['Topics'],
      summary: 'Retrieve a single topic',
    })
    .input(v.object({ id: v.string() }))
    .output(GetTopicResponseSuccessSchema),
  deleteTopicsId: oc
    .route({
      method: 'DELETE',
      path: '/topics/{id}',
      tags: ['Topics'],
      summary: 'Remove an existing topic',
    })
    .input(v.object({ id: v.string() }))
    .output(RemoveTopicResponseSuccessSchema),
  patchTopicsId: oc
    .route({
      method: 'PATCH',
      path: '/topics/{id}',
      tags: ['Topics'],
      summary: 'Update an existing topic',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the topic. Max 50 characters.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description('A description of the topic. Max 200 characters.'),
          ),
        ),
        visibility: v.optional(
          v.pipe(v.picklist(['public', 'private']), v.description('The visibility of the topic.')),
        ),
      }),
    )
    .output(UpdateTopicResponseSuccessSchema),
  getContactProperties: oc
    .route({
      method: 'GET',
      path: '/contact-properties',
      tags: ['Contact Properties'],
      summary: 'Retrieve a list of contact properties',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListContactPropertiesResponseSuccessSchema),
  postContactProperties: oc
    .route({
      method: 'POST',
      path: '/contact-properties',
      tags: ['Contact Properties'],
      summary: 'Create a new contact property',
      successStatus: 201,
    })
    .input(CreateContactPropertyOptionsSchema)
    .output(CreateContactPropertyResponseSuccessSchema),
  getContactPropertiesId: oc
    .route({
      method: 'GET',
      path: '/contact-properties/{id}',
      tags: ['Contact Properties'],
      summary: 'Retrieve a single contact property',
    })
    .input(v.object({ id: v.string() }))
    .output(GetContactPropertyResponseSuccessSchema),
  deleteContactPropertiesId: oc
    .route({
      method: 'DELETE',
      path: '/contact-properties/{id}',
      tags: ['Contact Properties'],
      summary: 'Remove an existing contact property',
    })
    .input(v.object({ id: v.string() }))
    .output(RemoveContactPropertyResponseSuccessSchema),
  patchContactPropertiesId: oc
    .route({
      method: 'PATCH',
      path: '/contact-properties/{id}',
      tags: ['Contact Properties'],
      summary: 'Update an existing contact property',
    })
    .input(
      v.object({
        id: v.string(),
        fallback_value: v.optional(
          v.pipe(
            v.union([v.string(), v.number()]),
            v.description(
              'The default value to use when the property is not set for a contact. Must match the type of the property.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateContactPropertyResponseSuccessSchema),
  getContactsContactIdSegments: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}/segments',
      tags: ['Contacts'],
      summary: 'Retrieve a list of segments for a contact',
    })
    .input(
      v.object({
        contact_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListContactSegmentsResponseSuccessSchema),
  postContactsContactIdSegmentsSegmentId: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/segments/{segment_id}',
      tags: ['Contacts'],
      summary: 'Add a contact to a segment',
    })
    .input(v.object({ contact_id: v.string(), segment_id: v.string() }))
    .output(AddContactToSegmentResponseSuccessSchema),
  deleteContactsContactIdSegmentsSegmentId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{contact_id}/segments/{segment_id}',
      tags: ['Contacts'],
      summary: 'Remove a contact from a segment',
    })
    .input(v.object({ contact_id: v.string(), segment_id: v.string() }))
    .output(RemoveContactFromSegmentResponseSuccessSchema),
  getContactsContactIdTopics: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}/topics',
      tags: ['Contacts'],
      summary: 'Retrieve topics for a contact',
    })
    .input(
      v.object({
        contact_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetContactTopicsResponseSuccessSchema),
  patchContactsContactIdTopics: oc
    .route({
      method: 'PATCH',
      path: '/contacts/{contact_id}/topics',
      tags: ['Contacts'],
      summary: 'Update topics for a contact',
    })
    .input(
      v.object({
        contact_id: v.string(),
        topics: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the topic.')),
              subscription: v.pipe(
                v.picklist(['opt_in', 'opt_out']),
                v.description('The subscription status (opt_in or opt_out).'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(UpdateContactTopicsResponseSuccessSchema),
  getLogs: oc
    .route({ method: 'GET', path: '/logs', tags: ['Logs'], summary: 'Retrieve a list of logs' })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListLogsResponseSchema),
  getLogsLogId: oc
    .route({
      method: 'GET',
      path: '/logs/{log_id}',
      tags: ['Logs'],
      summary: 'Retrieve a single log',
    })
    .input(
      v.object({
        log_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LogSchema),
  getAutomations: oc
    .route({
      method: 'GET',
      path: '/automations',
      tags: ['Automations'],
      summary: 'Retrieve a list of automations',
    })
    .input(
      v.object({
        status: v.optional(v.picklist(['enabled', 'disabled'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListAutomationsResponseSchema),
  postAutomations: oc
    .route({
      method: 'POST',
      path: '/automations',
      tags: ['Automations'],
      summary: 'Create an automation',
      successStatus: 201,
    })
    .input(CreateAutomationRequestSchema)
    .output(CreateAutomationResponseSchema),
  getAutomationsAutomationId: oc
    .route({
      method: 'GET',
      path: '/automations/{automation_id}',
      tags: ['Automations'],
      summary: 'Retrieve a single automation',
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AutomationSchema),
  deleteAutomationsAutomationId: oc
    .route({
      method: 'DELETE',
      path: '/automations/{automation_id}',
      tags: ['Automations'],
      summary: 'Delete an automation',
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DeleteAutomationResponseSchema),
  patchAutomationsAutomationId: oc
    .route({
      method: 'PATCH',
      path: '/automations/{automation_id}',
      tags: ['Automations'],
      summary: 'Update an automation',
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The name of the automation.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('The status of the automation.'),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.pipe(v.array(AutomationStepSchema), v.minLength(1), v.maxLength(150)),
            v.description(
              'The steps that compose the automation workflow. Must be provided together with `connections`.',
            ),
          ),
        ),
        connections: v.optional(
          v.pipe(
            v.array(AutomationConnectionSchema),
            v.description(
              'The connections between steps in the automation graph. Must be provided together with `steps`.',
            ),
          ),
        ),
      }),
    )
    .output(PatchAutomationResponseSchema),
  postAutomationsAutomationIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/automations/{automation_id}/duplicate',
      tags: ['Automations'],
      summary: 'Duplicate an automation',
      successStatus: 201,
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DuplicateAutomationResponseSchema),
  postAutomationsAutomationIdStop: oc
    .route({
      method: 'POST',
      path: '/automations/{automation_id}/stop',
      tags: ['Automations'],
      summary: 'Stop an automation',
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(StopAutomationResponseSchema),
  getAutomationsAutomationIdRuns: oc
    .route({
      method: 'GET',
      path: '/automations/{automation_id}/runs',
      tags: ['Automations'],
      summary: 'Retrieve a list of automation runs',
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListAutomationRunsResponseSchema),
  getAutomationsAutomationIdRunsRunId: oc
    .route({
      method: 'GET',
      path: '/automations/{automation_id}/runs/{run_id}',
      tags: ['Automations'],
      summary: 'Retrieve a single automation run',
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AutomationRunSchema),
  postAutomationsAutomationIdRunsRunIdCancel: oc
    .route({
      method: 'POST',
      path: '/automations/{automation_id}/runs/{run_id}/cancel',
      tags: ['Automations'],
      summary: 'Cancel an automation run',
      description:
        'Stops a running automation run. Steps that have not started yet are skipped. Returns 422 if the run has already finished.',
    })
    .input(
      v.object({
        automation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CancelAutomationRunResponseSchema),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'Retrieve a list of events',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListEventsResponseSchema),
  postEvents: oc
    .route({
      method: 'POST',
      path: '/events',
      tags: ['Events'],
      summary: 'Create an event',
      successStatus: 201,
    })
    .input(CreateEventRequestSchema)
    .output(CreateEventResponseSchema),
  postEventsSend: oc
    .route({
      method: 'POST',
      path: '/events/send',
      tags: ['Events'],
      summary: 'Send an event',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(SendEventRequestSchema)
    .output(SendEventResponseSchema),
  getEventsIdentifier: oc
    .route({
      method: 'GET',
      path: '/events/{identifier}',
      tags: ['Events'],
      summary: 'Retrieve a single event',
    })
    .input(v.object({ identifier: v.string() }))
    .output(EventSchema),
  deleteEventsIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/events/{identifier}',
      tags: ['Events'],
      summary: 'Delete an event',
    })
    .input(v.object({ identifier: v.string() }))
    .output(RemoveEventResponseSchema),
  patchEventsIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/events/{identifier}',
      tags: ['Events'],
      summary: 'Update an event',
    })
    .input(
      v.object({
        identifier: v.string(),
        schema: v.pipe(
          v.nullable(v.object({})),
          v.description(
            'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
          ),
        ),
      }),
    )
    .output(UpdateEventResponseSchema),
  getSuppressions: oc
    .route({
      method: 'GET',
      path: '/suppressions',
      tags: ['Suppressions'],
      summary: 'Retrieve a list of suppressions',
    })
    .input(
      v.object({
        origin: v.optional(v.picklist(['bounce', 'complaint', 'manual'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListSuppressionsResponseSuccessSchema),
  postSuppressions: oc
    .route({
      method: 'POST',
      path: '/suppressions',
      tags: ['Suppressions'],
      summary: 'Create a suppression',
      successStatus: 201,
    })
    .input(CreateSuppressionOptionsSchema)
    .output(CreateSuppressionResponseSuccessSchema),
  postSuppressionsBatchAdd: oc
    .route({
      method: 'POST',
      path: '/suppressions/batch/add',
      tags: ['Suppressions'],
      summary: 'Add up to 100 suppressions at once',
      successStatus: 201,
    })
    .input(BatchAddSuppressionsOptionsSchema)
    .output(BatchAddSuppressionsResponseSuccessSchema),
  postSuppressionsBatchRemove: oc
    .route({
      method: 'POST',
      path: '/suppressions/batch/remove',
      tags: ['Suppressions'],
      summary: 'Remove up to 100 suppressions at once',
    })
    .input(BatchRemoveSuppressionsOptionsSchema)
    .output(BatchRemoveSuppressionsResponseSuccessSchema),
  getSuppressionsSuppression: oc
    .route({
      method: 'GET',
      path: '/suppressions/{suppression}',
      tags: ['Suppressions'],
      summary: 'Retrieve a single suppression by ID or email',
    })
    .input(v.object({ suppression: v.string() }))
    .output(GetSuppressionResponseSuccessSchema),
  deleteSuppressionsSuppression: oc
    .route({
      method: 'DELETE',
      path: '/suppressions/{suppression}',
      tags: ['Suppressions'],
      summary: 'Remove a single suppression by ID or email',
    })
    .input(v.object({ suppression: v.string() }))
    .output(RemoveSuppressionResponseSuccessSchema),
  getUsage: oc
    .route({
      method: 'GET',
      path: '/usage',
      tags: ['Usage'],
      summary: 'Retrieve account usage',
      description: "Retrieve your account's current usage and plan limits.",
    })
    .output(GetUsageResponseSuccessSchema),
  getInboxes: oc
    .route({
      method: 'GET',
      path: '/inboxes',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inboxes',
      description:
        'Returns the inboxes of the team, newest first. The list items carry fewer fields than a single inbox. Retrieve an inbox to get all its fields. The `after` and `before` cursors take an inbox ID, and only one of them can be passed, or the request returns a 422. A value that is not a UUID returns a 422, and an unknown ID returns a 404.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListInboxesResponseSuccessSchema),
  postInboxes: oc
    .route({
      method: 'POST',
      path: '/inboxes',
      tags: ['Inboxes'],
      summary: 'Create an inbox',
      description:
        'Creates an inbox that sends and receives email at an address on one of your domains. The domain must belong to the team. Without `forwarding`, the domain must have receiving enabled, with DKIM and SPF verified and the inbound MX record verified or pending. With `forwarding` set to `true`, the domain only needs DKIM and SPF verified for sending, and Resend generates a `receiving_address` on the team inbound domain, and a team without an inbound domain gets a 422. A domain that does not meet these rules returns a 422 validation_error. An address or receiving address that is already in use returns a 409. A team that has reached the inbox limit of its plan returns a 403 validation_error. A blocked account returns a 451.',
      successStatus: 201,
    })
    .input(CreateInboxOptionsSchema)
    .output(CreateInboxResponseSuccessSchema),
  getInboxesInboxId: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}',
      tags: ['Inboxes'],
      summary: 'Retrieve a single inbox by ID or email address',
    })
    .input(v.object({ inbox_id: v.string() }))
    .output(InboxSchema),
  deleteInboxesInboxId: oc
    .route({
      method: 'DELETE',
      path: '/inboxes/{inbox_id}',
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox by ID or email address',
      description:
        'Removes the inbox. An inbox that does not exist or was already removed returns a 404 not_found.',
    })
    .input(v.object({ inbox_id: v.string() }))
    .output(RemoveInboxResponseSuccessSchema),
  patchInboxesInboxId: oc
    .route({
      method: 'PATCH',
      path: '/inboxes/{inbox_id}',
      tags: ['Inboxes'],
      summary: 'Update an existing inbox by ID or email address',
      description:
        'Updates the internal name of the inbox or the name recipients see when mail is sent from it. At least one of `name` or `from_name` is required.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'New internal name for the inbox. Recipients do not see it. Between 1 and 64 characters after trimming.',
            ),
            v.metadata({ examples: ['Customer Support'] }),
          ),
        ),
        from_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(78)),
            v.description(
              'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string removes it.',
            ),
            v.metadata({ examples: ['Ada from Support'] }),
          ),
        ),
      }),
    )
    .output(UpdateInboxResponseSuccessSchema),
  getInboxesInboxIdAgent: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/agent',
      tags: ['Inboxes'],
      summary: 'Retrieve the agent settings for an inbox',
      description:
        'Returns the agent settings of the inbox. An inbox without a configured agent returns empty settings: `instructions` and `tone` are null and `actions` is an empty array.',
    })
    .input(v.object({ inbox_id: v.string() }))
    .output(InboxAgentSchema),
  patchInboxesInboxIdAgent: oc
    .route({
      method: 'PATCH',
      path: '/inboxes/{inbox_id}/agent',
      tags: ['Inboxes'],
      summary: 'Update the agent settings for an inbox',
      description:
        'Updates the agent settings of the inbox. The agent is created when the inbox has none. Omitted fields keep their current value.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        instructions: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000))),
            v.description(
              'Instructions the agent follows when it handles the threads of the inbox. Max 4000 characters. Leading and trailing whitespace is trimmed, and the trimmed value must not be empty. Send null to clear the instructions.',
            ),
            v.metadata({ examples: ['Answer refund questions yourself. Escalate legal threats.'] }),
          ),
        ),
        tone: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'concise_professional',
                'concise_casual',
                'expanded_professional',
                'expanded_casual',
              ]),
            ),
            v.description('The tone the agent writes in. Send null to clear the tone.'),
            v.metadata({ examples: ['concise_professional'] }),
          ),
        ),
        actions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'draft_reply',
                'forward_thread',
                'add_labels',
                'assign_thread',
                'mark_as_spam',
                'archive',
                'move_to_trash',
              ]),
            ),
            v.description(
              'The actions the agent can take. Replaces the whole set. Duplicates are removed. Send an empty array to disable all actions. The old names `archive_thread` and `delete_thread` return a 422. Use `archive` and `move_to_trash`.',
            ),
            v.metadata({ examples: [['draft_reply', 'add_labels']] }),
          ),
        ),
      }),
    )
    .output(UpdateInboxAgentResponseSuccessSchema),
  getInboxesInboxIdLabels: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/labels',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inbox labels',
      description: 'Returns every label on the inbox, oldest first. The list is not paginated.',
    })
    .input(v.object({ inbox_id: v.string() }))
    .output(ListInboxLabelsResponseSuccessSchema),
  postInboxesInboxIdLabels: oc
    .route({
      method: 'POST',
      path: '/inboxes/{inbox_id}/labels',
      tags: ['Inboxes'],
      summary: 'Create a label on an inbox',
      description:
        'A label is a named, colored tag that belongs to one inbox. An inbox can have at most 100 labels. Label names are unique per inbox, compared without case. A duplicate name or a full inbox returns a 422 validation_error.',
      successStatus: 201,
    })
    .input(
      v.object({
        inbox_id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
          ),
          v.metadata({ examples: ['Urgent'] }),
        ),
        color: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
            v.description(
              'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
            ),
            v.metadata({ examples: ['#E93D82'] }),
          ),
        ),
      }),
    )
    .output(CreateInboxLabelResponseSuccessSchema),
  deleteInboxesInboxIdLabelsLabelId: oc
    .route({
      method: 'DELETE',
      path: '/inboxes/{inbox_id}/labels/{label_id}',
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox label',
      description: 'Deletes the label and removes it from every thread that carries it.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        label_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RemoveInboxLabelResponseSuccessSchema),
  patchInboxesInboxIdLabelsLabelId: oc
    .route({
      method: 'PATCH',
      path: '/inboxes/{inbox_id}/labels/{label_id}',
      tags: ['Inboxes'],
      summary: 'Update an existing inbox label',
      description:
        'Renames or recolors a label. Omitted fields keep their current value. A new name must not match another label on the inbox, compared without case, or the request returns a 422 validation_error.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        label_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
            ),
            v.metadata({ examples: ['Billing'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
            v.description(
              'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
            ),
            v.metadata({ examples: ['#F76B15'] }),
          ),
        ),
      }),
    )
    .output(UpdateInboxLabelResponseSuccessSchema),
  getInboxesInboxIdThreads: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/threads',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inbox threads',
      description:
        'Returns the threads in an inbox, most recently active first. A thread is a conversation made up of one or more emails. The `after` and `before` cursors take a thread ID, and only one of them can be passed. A cursor that is not a UUID, such as a date, returns a 422 validation_error. A cursor thread that is not in the selected folders returns a 404. To find threads by text, sender, recipient, attachment, or date, use the search threads endpoint.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        folders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(50),
          ),
        ),
        read: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListInboxThreadsResponseSuccessSchema),
  getInboxesInboxIdThreadsSearch: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/threads/search',
      tags: ['Inboxes'],
      summary: 'Search the threads of an inbox',
      description:
        'Finds threads by the text of their emails, who sent or received them, whether they have attachments, and their dates. Results are ordered by latest activity, newest first, and paginate like the list threads endpoint, so a cursor that is not a thread ID returns a 422. Search can be up to about a minute behind new emails. Different parameters combine, so a thread must match all of them. `folders`, `labels`, and `read` apply to the thread. `query`, `from`, `to`, `cc`, `bcc`, `has_attachment`, `start_date`, and `end_date` must all match the same email in the thread. When any of these email filters is set, the matching email must itself be in one of `folders`. For `sent`, that means an email the inbox sent. When more than 10,000 threads match, search covers the 10,000 with the newest matching email.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        from: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(20),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(20),
          ),
        ),
        cc: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(20),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(20),
          ),
        ),
        has_attachment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        folders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(50),
          ),
        ),
        read: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(SearchInboxThreadsResponseSuccessSchema),
  getInboxesInboxIdThreadsThreadId: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/threads/{thread_id}',
      tags: ['Inboxes'],
      summary: 'Retrieve a single inbox thread',
      description:
        'Returns the thread summary. The emails in the thread are listed with the list thread emails endpoint.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxThreadSummarySchema),
  deleteInboxesInboxIdThreadsThreadId: oc
    .route({
      method: 'DELETE',
      path: '/inboxes/{inbox_id}/threads/{thread_id}',
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox thread',
      description:
        'Moves the thread to `trash` and schedules it for deletion in 30 days. This is reversible. To restore the thread, update its `folder` to `inbox`, `archive`, or `spam`, which also clears the deletion deadline.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RemoveInboxThreadResponseSuccessSchema),
  patchInboxesInboxIdThreadsThreadId: oc
    .route({
      method: 'PATCH',
      path: '/inboxes/{inbox_id}/threads/{thread_id}',
      tags: ['Inboxes'],
      summary: 'Update an existing inbox thread',
      description:
        'Marks a thread read or unread, or moves it to a folder. At least one of `read` or `folder` is required. To change the labels of a thread, use the add, set, and remove thread labels endpoints. This endpoint ignores the removed `add_label_ids` and `remove_label_ids` fields, so a body with only those fields returns a 422 validation_error. Moving a thread out of `trash` restores it and clears its deletion deadline. The changes apply in this order: `read`, then `folder`. They are not atomic.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        read: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Marks every email in the thread read or unread.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        folder: v.optional(
          v.pipe(
            v.picklist(['inbox', 'archive', 'spam', 'trash']),
            v.description(
              'Moves the thread to this folder. `sent` is assigned automatically and cannot be set.',
            ),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
      }),
    )
    .output(InboxThreadSummarySchema),
  postInboxesInboxIdThreadsThreadIdLabels: oc
    .route({
      method: 'POST',
      path: '/inboxes/{inbox_id}/threads/{thread_id}/labels',
      tags: ['Inboxes'],
      summary: 'Add labels to an inbox thread',
      description:
        'Applies one or more labels to the thread. Labels already on the thread stay on it. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. To replace the labels of the thread, use the set thread labels endpoint.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        labels: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
          ),
          v.description(
            'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
          ),
          v.metadata({ examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']] }),
        ),
      }),
    )
    .output(InboxThreadLabelListSchema),
  putInboxesInboxIdThreadsThreadIdLabels: oc
    .route({
      method: 'PUT',
      path: '/inboxes/{inbox_id}/threads/{thread_id}/labels',
      tags: ['Inboxes'],
      summary: 'Set the labels of an inbox thread',
      description:
        'Replaces every label on the thread with the given labels, in one atomic change. Labels on the thread that are not in the list are taken off it. The labels themselves are kept. An empty array takes every label off the thread. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        labels: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(100),
          ),
          v.description(
            'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
          ),
          v.metadata({ examples: [['7f9c1d2e-4a6b-4c3d-8e15-9b0a7c6d5e34']] }),
        ),
      }),
    )
    .output(InboxThreadLabelListSchema),
  deleteInboxesInboxIdThreadsThreadIdLabelsLabelId: oc
    .route({
      method: 'DELETE',
      path: '/inboxes/{inbox_id}/threads/{thread_id}/labels/{label_id}',
      tags: ['Inboxes'],
      summary: 'Remove a label from an inbox thread',
      description:
        'Takes one label off the thread. The label itself is kept, and stays on every other thread that carries it. To delete the label, use the remove inbox label endpoint. The response lists every label on the thread after the change. A label that is not on the thread returns a 200 with the current labels. A label ID that is not a label of the inbox returns a 404 `Label not found.`. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        label_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxThreadLabelListSchema),
  getInboxesInboxIdThreadsThreadIdEmails: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/threads/{thread_id}/emails',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of thread emails',
      description:
        'Returns the messages of a thread, oldest first. Pass the `id` of the last message as `after` to get the next, newer page. Pass the `id` of the first message as `before` to get the previous, older page. Passing both `after` and `before`, or a cursor that is not a UUID, returns a 422. A cursor that is not a message of the thread returns a 404.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListInboxThreadEmailsResponseSuccessSchema),
  getInboxesInboxIdThreadsThreadIdEmailsEmailId: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}',
      tags: ['Inboxes'],
      summary: 'Retrieve a single thread email',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxThreadEmailSchema),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply: oc
    .route({
      method: 'POST',
      path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/reply',
      tags: ['Inboxes'],
      summary: 'Reply to a thread email',
      description:
        "Sends a reply from the inbox address right away, with no stored draft. The `to` recipients come from the message you reply to. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has no `Reply-To`. For a message the inbox sent, the reply goes to that message's `to` recipients. Set `reply_all` to also copy the other recipients of the message. The reply threads under the message through the `In-Reply-To` and `References` headers. When no recipient can be found for the reply, the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.",
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(49)), v.null()]),
            v.description(
              'CC recipient email address. For multiple addresses, send as an array of strings. Without `reply_all`, the reply copies only these addresses. With `reply_all`, these addresses are merged with the copied recipients, without duplicates. `cc` and `bcc` combined must be fewer than 50 addresses. After the `to` recipients are added, the reply cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['billing@acme.com']] }),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(49)), v.null()]),
            v.description(
              'BCC recipient email address. For multiple addresses, send as an array of strings. BCC recipients of the original message are never copied. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['records@acme.com']] }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.description('The HTML body of the reply.'),
            v.metadata({ examples: ['<p>Refund issued for order 1041.</p>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The plain-text body of the reply.'),
            v.metadata({ examples: ['Refund issued for order 1041.'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'The subject of the reply. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Re:` if it does not already start with it.',
            ),
            v.metadata({ examples: ['Re: Refund for order 1041'] }),
          ),
        ),
        reply_all: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed.",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(AttachmentSchema)),
            v.description(
              'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. The `content` of all files can total at most 25 MB. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            ),
            v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
          ),
        ),
      }),
    )
    .output(ReplyInboxThreadEmailResponseSuccessSchema),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward: oc
    .route({
      method: 'POST',
      path: '/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/forward',
      tags: ['Inboxes'],
      summary: 'Forward a thread email',
      description:
        'Forwards a message from the inbox address right away, with no stored draft. The original message is quoted under a forwarded-message banner, below the optional `html` or `text` note. The attachments of the original message are sent with the forward, together with any `attachments` you add. The request returns a 422 when they exceed 25 MB of `content` in total. An original attachment that was sent from a URL (`path`) cannot be forwarded, and the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        thread_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        to: v.pipe(
          v.union([v.string(), v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50))]),
          v.description(
            'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
          v.metadata({ examples: [['colleague@example.org']] }),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['billing@acme.com']] }),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['records@acme.com']] }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.string(),
            v.description('An HTML note sent above the quoted original.'),
            v.metadata({ examples: ['<p>Flagging this refund request for you.</p>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('A plain-text note sent above the quoted original.'),
            v.metadata({ examples: ['Flagging this refund request for you.'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
            ),
            v.metadata({ examples: ['Fwd: Refund for order 1041'] }),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(AttachmentSchema)),
            v.description(
              'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            ),
            v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
          ),
        ),
      }),
    )
    .output(ForwardInboxThreadEmailResponseSuccessSchema),
  getInboxesInboxIdDrafts: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/drafts',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of drafts',
      description:
        'Returns the unsent drafts on the inbox, most recently updated first. The `after` and `before` cursors take a Draft ID from the current page, and only one of them can be passed. A cursor that is not a UUID, or both cursors together, return a 422. A cursor that is not an unsent draft on this inbox returns a 404.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListInboxDraftsResponseSuccessSchema),
  postInboxesInboxIdDrafts: oc
    .route({
      method: 'POST',
      path: '/inboxes/{inbox_id}/drafts',
      tags: ['Inboxes'],
      summary: 'Create a draft',
      description:
        "Creates an unsent draft on the inbox. Omit `thread_id` and `reply_to_email_id` for a draft that starts a new thread. Pass both together for a reply draft in an existing thread. A reply draft without `to` is addressed to the sender of the email it replies to, or to its Reply-To when set. For an email the inbox sent, it defaults to that email's `to` recipients. Send `to: []` to leave it empty. At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. Attachments are stored on the draft, so a `path` file is downloaded when the request is made. Returns 201 for a new draft. Only one unsent reply draft can target an email, so a reply draft request for an email that already has one returns 200 with the ID of the existing draft. An unknown `thread_id`, or a `reply_to_email_id` that is not in that thread, returns a 404. That request ignores every other field, except `attachments`, which replaces the attachments of the existing draft when sent. A reply draft created without `subject` stores an empty subject. When it is sent, it takes the thread subject, prefixed with `Re:` when it does not already start with it.",
      successDescription:
        'The reply draft for this email already exists. The response holds the ID of the existing draft, and the request fields other than `attachments` are not applied.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        to: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['ada@example.org']] }),
          ),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
            v.description(
              'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
            ),
            v.metadata({ examples: ['Refund for order 1041'] }),
          ),
        ),
        html: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The HTML body.'),
            v.metadata({ examples: ['<p>Refund issued for order 1041.</p>'] }),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The plain text body.'),
            v.metadata({ examples: ['Refund issued for order 1041.'] }),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(InboxDraftAttachmentInputSchema)),
            v.description(
              'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
            ),
          ),
        ),
        thread_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Thread ID to reply in. Must be sent with `reply_to_email_id`.'),
            v.metadata({ examples: ['4d8e2a1c-9b3f-4c6d-8a21-3e5f7c9c0d12'] }),
          ),
        ),
        reply_to_email_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
            ),
            v.metadata({ examples: ['5b1a9f47-2c8d-4e6f-9a03-1d2e3f4a5b60'] }),
          ),
        ),
      }),
    )
    .output(CreateInboxDraftResponseSuccessSchema),
  getInboxesInboxIdDraftsDraftId: oc
    .route({
      method: 'GET',
      path: '/inboxes/{inbox_id}/drafts/{draft_id}',
      tags: ['Inboxes'],
      summary: 'Retrieve a single draft',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InboxDraftSchema),
  deleteInboxesInboxIdDraftsDraftId: oc
    .route({
      method: 'DELETE',
      path: '/inboxes/{inbox_id}/drafts/{draft_id}',
      tags: ['Inboxes'],
      summary: 'Remove an existing draft',
      description:
        'Discards an unsent draft. A draft that was already sent, or that changed during the request, returns a 409.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RemoveInboxDraftResponseSuccessSchema),
  patchInboxesInboxIdDraftsDraftId: oc
    .route({
      method: 'PATCH',
      path: '/inboxes/{inbox_id}/drafts/{draft_id}',
      tags: ['Inboxes'],
      summary: 'Update an existing draft',
      description:
        'Updates the content of an unsent draft. Omitted fields are left unchanged. Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Sending `attachments` replaces every attachment on the draft. A request that sets `text` or `html` replaces the whole body. The body part you omit from that request becomes `null`. The merged draft must still contain at least one non-empty field, and its combined recipients cannot exceed 50. A draft that was already sent, or that changed during the request, returns a 409. The response holds only the Draft ID. Retrieve the draft to read its content.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        to: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name. Pass `null` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
            v.metadata({ examples: [['ada@example.org']] }),
          ),
        ),
        cc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The CC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        bcc: v.optional(
          v.pipe(
            v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'The BCC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
            v.description(
              'The subject. Max 2000 characters. Cannot be only whitespace or contain a line break. Pass `null` to clear.',
            ),
            v.metadata({ examples: ['Refund issued for order 1041'] }),
          ),
        ),
        html: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The HTML body. Pass `null` to clear.')),
        ),
        text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The plain text body. Pass `null` to clear.'),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(InboxDraftAttachmentInputSchema)),
            v.description(
              'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. Sending the field replaces every attachment on the draft. Send `[]` to remove them all. `null` also removes them all.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateInboxDraftResponseSuccessSchema),
  postInboxesInboxIdDraftsDraftIdSend: oc
    .route({
      method: 'POST',
      path: '/inboxes/{inbox_id}/drafts/{draft_id}/send',
      tags: ['Inboxes'],
      summary: 'Send a draft',
      description:
        'Sends the draft from the inbox address. A reply draft is sent in its thread. A draft without a thread starts a new thread. The draft must have at least one `to` recipient and `html` or `text`, or the request returns a 422. A standalone draft also needs a non-empty `subject`. A reply draft with an empty `subject` is sent with the thread subject, prefixed with `Re:` when it does not already start with it. A draft that was already sent returns a 409. The request body is optional and takes only `headers`. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
    })
    .input(
      v.object({
        inbox_id: v.string(),
        draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
            ),
            v.metadata({ examples: [{ 'X-Ticket-Id': '4821' }] }),
          ),
        ),
      }),
    )
    .output(SendInboxDraftResponseSuccessSchema),
  postEmailSent: oc
    .route({
      method: 'POST',
      path: '/email.sent',
      tags: ['Webhook Events'],
      summary: 'Email sent',
      description:
        "Occurs whenever the API request was successful. Resend will attempt to deliver the message to the recipient's mail server.",
      successStatus: 201,
    })
    .input(EmailSentEventSchema),
  postEmailDelivered: oc
    .route({
      method: 'POST',
      path: '/email.delivered',
      tags: ['Webhook Events'],
      summary: 'Email delivered',
      description:
        "Occurs whenever Resend successfully delivered the email to the recipient's mail server.",
      successStatus: 201,
    })
    .input(EmailDeliveredEventSchema),
  postEmailDeliveryDelayed: oc
    .route({
      method: 'POST',
      path: '/email.delivery_delayed',
      tags: ['Webhook Events'],
      summary: 'Email delivery delayed',
      description:
        "Occurs whenever the email couldn't be delivered due to a temporary issue, such as the recipient's inbox being full or the receiving server experiencing a transient issue.",
      successStatus: 201,
    })
    .input(EmailDeliveryDelayedEventSchema),
  postEmailBounced: oc
    .route({
      method: 'POST',
      path: '/email.bounced',
      tags: ['Webhook Events'],
      summary: 'Email bounced',
      description: "Occurs whenever the recipient's mail server permanently rejected the email.",
      successStatus: 201,
    })
    .input(EmailBouncedEventSchema),
  postEmailComplained: oc
    .route({
      method: 'POST',
      path: '/email.complained',
      tags: ['Webhook Events'],
      summary: 'Email complained',
      description:
        'Occurs whenever the email was successfully delivered, but the recipient marked it as spam.',
      successStatus: 201,
    })
    .input(EmailComplainedEventSchema),
  postEmailOpened: oc
    .route({
      method: 'POST',
      path: '/email.opened',
      tags: ['Webhook Events'],
      summary: 'Email opened',
      description:
        'Occurs whenever the recipient opened the email. Requires open tracking to be enabled.',
      successStatus: 201,
    })
    .input(EmailOpenedEventSchema),
  postEmailClicked: oc
    .route({
      method: 'POST',
      path: '/email.clicked',
      tags: ['Webhook Events'],
      summary: 'Email clicked',
      description:
        'Occurs whenever the recipient clicks on an email link. Requires click tracking to be enabled.',
      successStatus: 201,
    })
    .input(EmailClickedEventSchema),
  postEmailFailed: oc
    .route({
      method: 'POST',
      path: '/email.failed',
      tags: ['Webhook Events'],
      summary: 'Email failed',
      description:
        'Occurs whenever the email failed to send due to an error such as invalid recipients, API key problems, domain verification issues, email quota limits, or other sending failures.',
      successStatus: 201,
    })
    .input(EmailFailedEventSchema),
  postEmailScheduled: oc
    .route({
      method: 'POST',
      path: '/email.scheduled',
      tags: ['Webhook Events'],
      summary: 'Email scheduled',
      description: 'Occurs whenever the email is scheduled to be sent.',
      successStatus: 201,
    })
    .input(EmailScheduledEventSchema),
  postEmailSuppressed: oc
    .route({
      method: 'POST',
      path: '/email.suppressed',
      tags: ['Webhook Events'],
      summary: 'Email suppressed',
      description:
        "Occurs whenever the email is suppressed by Resend, such as when the recipient's address is on the account-level suppression list.",
      successStatus: 201,
    })
    .input(EmailSuppressedEventSchema),
  postEmailReceived: oc
    .route({
      method: 'POST',
      path: '/email.received',
      tags: ['Webhook Events'],
      summary: 'Email received',
      description:
        'Occurs whenever Resend successfully receives an inbound email on a receiving domain.',
      successStatus: 201,
    })
    .input(EmailReceivedEventSchema),
  postContactCreated: oc
    .route({
      method: 'POST',
      path: '/contact.created',
      tags: ['Webhook Events'],
      summary: 'Contact created',
      description:
        'Occurs whenever a contact was successfully created. Note: when importing multiple contacts via CSV, this event is not triggered.',
      successStatus: 201,
    })
    .input(ContactCreatedEventSchema),
  postContactUpdated: oc
    .route({
      method: 'POST',
      path: '/contact.updated',
      tags: ['Webhook Events'],
      summary: 'Contact updated',
      description: 'Occurs whenever a contact was successfully updated.',
      successStatus: 201,
    })
    .input(ContactUpdatedEventSchema),
  postContactDeleted: oc
    .route({
      method: 'POST',
      path: '/contact.deleted',
      tags: ['Webhook Events'],
      summary: 'Contact deleted',
      description: 'Occurs whenever a contact was successfully deleted.',
      successStatus: 201,
    })
    .input(ContactDeletedEventSchema),
  postContactTopicsUpdated: oc
    .route({
      method: 'POST',
      path: '/contact.topics.updated',
      tags: ['Webhook Events'],
      summary: 'Contact topics updated',
      description: "Occurs whenever a contact's topic subscriptions were updated.",
      successStatus: 201,
    })
    .input(ContactTopicsUpdatedEventSchema),
  postDomainCreated: oc
    .route({
      method: 'POST',
      path: '/domain.created',
      tags: ['Webhook Events'],
      summary: 'Domain created',
      description: 'Occurs when a domain was successfully created.',
      successStatus: 201,
    })
    .input(DomainCreatedEventSchema),
  postDomainUpdated: oc
    .route({
      method: 'POST',
      path: '/domain.updated',
      tags: ['Webhook Events'],
      summary: 'Domain updated',
      description: 'Occurs when a domain was successfully updated.',
      successStatus: 201,
    })
    .input(DomainUpdatedEventSchema),
  postDomainDeleted: oc
    .route({
      method: 'POST',
      path: '/domain.deleted',
      tags: ['Webhook Events'],
      summary: 'Domain deleted',
      description: 'Occurs when a domain was successfully deleted.',
      successStatus: 201,
    })
    .input(DomainDeletedEventSchema),
  postSuppressionAdded: oc
    .route({
      method: 'POST',
      path: '/suppression.added',
      tags: ['Webhook Events'],
      summary: 'Suppression added',
      description: 'Occurs whenever an email address was added to the suppression list.',
      successStatus: 201,
    })
    .input(SuppressionAddedEventSchema),
  postSuppressionRemoved: oc
    .route({
      method: 'POST',
      path: '/suppression.removed',
      tags: ['Webhook Events'],
      summary: 'Suppression removed',
      description: 'Occurs whenever an email address was removed from the suppression list.',
      successStatus: 201,
    })
    .input(SuppressionRemovedEventSchema),
  postTopicCreated: oc
    .route({
      method: 'POST',
      path: '/topic.created',
      tags: ['Webhook Events'],
      summary: 'Topic created',
      description: 'Occurs whenever a topic was successfully created.',
      successStatus: 201,
    })
    .input(TopicCreatedEventSchema),
  postTopicUpdated: oc
    .route({
      method: 'POST',
      path: '/topic.updated',
      tags: ['Webhook Events'],
      summary: 'Topic updated',
      description: 'Occurs whenever a topic was successfully updated.',
      successStatus: 201,
    })
    .input(TopicUpdatedEventSchema),
  postTopicDeleted: oc
    .route({
      method: 'POST',
      path: '/topic.deleted',
      tags: ['Webhook Events'],
      summary: 'Topic deleted',
      description: 'Occurs whenever a topic was successfully deleted.',
      successStatus: 201,
    })
    .input(TopicDeletedEventSchema),
  postInboxCreated: oc
    .route({
      method: 'POST',
      path: '/inbox.created',
      tags: ['Webhook Events'],
      summary: 'Inbox created',
      description: 'Occurs whenever an inbox was created.',
      successStatus: 201,
    })
    .input(InboxCreatedEventSchema),
  postInboxUpdated: oc
    .route({
      method: 'POST',
      path: '/inbox.updated',
      tags: ['Webhook Events'],
      summary: 'Inbox updated',
      description: 'Occurs whenever the settings of an inbox changed.',
      successStatus: 201,
    })
    .input(InboxUpdatedEventSchema),
  postInboxDeleted: oc
    .route({
      method: 'POST',
      path: '/inbox.deleted',
      tags: ['Webhook Events'],
      summary: 'Inbox deleted',
      description: 'Occurs whenever an inbox was deleted. The payload carries only the inbox ID.',
      successStatus: 201,
    })
    .input(InboxDeletedEventSchema),
  postInboxThreadCreated: oc
    .route({
      method: 'POST',
      path: '/inbox.thread.created',
      tags: ['Webhook Events'],
      summary: 'Inbox thread created',
      description:
        'Occurs whenever the first email of a thread landed in an inbox, inbound or outbound. The `source` is always `system`, because the email pipeline sends this event, even when the API or an agent sent the email.',
      successStatus: 201,
    })
    .input(InboxThreadCreatedEventSchema),
  postInboxEmailReceived: oc
    .route({
      method: 'POST',
      path: '/inbox.email.received',
      tags: ['Webhook Events'],
      summary: 'Inbox email received',
      description:
        'Occurs whenever an inbound email was added to a thread. The `source` is always `system`.',
      successStatus: 201,
    })
    .input(InboxEmailReceivedEventSchema),
  postInboxEmailSent: oc
    .route({
      method: 'POST',
      path: '/inbox.email.sent',
      tags: ['Webhook Events'],
      summary: 'Inbox email sent',
      description:
        'Occurs whenever an outbound email was accepted for delivery and added to a thread. The `source` is always `system`. When the email comes from a draft, `inbox.draft.sent` is also sent, from the send call. The two events come from separate paths, so their delivery order is not fixed.',
      successStatus: 201,
    })
    .input(InboxEmailSentEventSchema),
  postInboxThreadFolderUpdated: oc
    .route({
      method: 'POST',
      path: '/inbox.thread.folder.updated',
      tags: ['Webhook Events'],
      summary: 'Inbox thread folder updated',
      description:
        'Occurs whenever a thread moved between folders. Moving a thread to a label can send both this event and `inbox.thread.labels.updated` for the same thread.',
      successStatus: 201,
    })
    .input(InboxThreadFolderUpdatedEventSchema),
  postInboxThreadAssigned: oc
    .route({
      method: 'POST',
      path: '/inbox.thread.assigned',
      tags: ['Webhook Events'],
      summary: 'Inbox thread assigned',
      description: 'Occurs whenever a thread was assigned or reassigned.',
      successStatus: 201,
    })
    .input(InboxThreadAssignedEventSchema),
  postInboxThreadUnassigned: oc
    .route({
      method: 'POST',
      path: '/inbox.thread.unassigned',
      tags: ['Webhook Events'],
      summary: 'Inbox thread unassigned',
      description: 'Occurs whenever a thread was unassigned.',
      successStatus: 201,
    })
    .input(InboxThreadUnassignedEventSchema),
  postInboxThreadLabelsUpdated: oc
    .route({
      method: 'POST',
      path: '/inbox.thread.labels.updated',
      tags: ['Webhook Events'],
      summary: 'Inbox thread labels updated',
      description:
        'Occurs whenever labels were applied to or removed from a thread. One event lists every label that one request added to or removed from the thread. A request that changes no label sends no event. Deleting a label does not send this event for the threads that had it.',
      successStatus: 201,
    })
    .input(InboxThreadLabelsUpdatedEventSchema),
  postInboxDraftCreated: oc
    .route({
      method: 'POST',
      path: '/inbox.draft.created',
      tags: ['Webhook Events'],
      summary: 'Inbox draft created',
      description: 'Occurs whenever a draft was created, standalone or reply.',
      successStatus: 201,
    })
    .input(InboxDraftCreatedEventSchema),
  postInboxDraftUpdated: oc
    .route({
      method: 'POST',
      path: '/inbox.draft.updated',
      tags: ['Webhook Events'],
      summary: 'Inbox draft updated',
      description: 'Occurs whenever a draft was edited.',
      successStatus: 201,
    })
    .input(InboxDraftUpdatedEventSchema),
  postInboxDraftSent: oc
    .route({
      method: 'POST',
      path: '/inbox.draft.sent',
      tags: ['Webhook Events'],
      summary: 'Inbox draft sent',
      description:
        'Occurs whenever a draft was sent. This event fires from the send call. `inbox.email.sent` follows once the email is accepted for delivery.',
      successStatus: 201,
    })
    .input(InboxDraftSentEventSchema),
  postInboxDraftDeleted: oc
    .route({
      method: 'POST',
      path: '/inbox.draft.deleted',
      tags: ['Webhook Events'],
      summary: 'Inbox draft deleted',
      description:
        'Occurs whenever a draft was discarded. The draft is already gone, so the payload has no `draft` object.',
      successStatus: 201,
    })
    .input(InboxDraftDeletedEventSchema),
}
