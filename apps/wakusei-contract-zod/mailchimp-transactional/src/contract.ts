import { oc } from '@orpc/contract'
import {
  AllowlistsAddRequestSchema,
  AllowlistsAddResponseSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsDeleteResponseSchema,
  AllowlistsListRequestSchema,
  AllowlistsListResponseSchema,
  ExportSchema,
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsListResponseSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
  IPSchema,
  IPsCancelWarmupRequestSchema,
  IPsCheckCustomDnsRequestSchema,
  IPsCheckCustomDnsResponseSchema,
  IPsCreatePoolRequestSchema,
  IPsDeletePoolRequestSchema,
  IPsDeletePoolResponseSchema,
  IPsDeleteRequestSchema,
  IPsDeleteResponseSchema,
  IPsInfoRequestSchema,
  IPsListPoolsRequestSchema,
  IPsListPoolsResponseSchema,
  IPsListRequestSchema,
  IPsListResponseSchema,
  IPsPoolInfoRequestSchema,
  IPsPoolSchema,
  IPsProvisionRequestSchema,
  IPsProvisionResponseSchema,
  IPsSetCustomDnsRequestSchema,
  IPsSetPoolRequestSchema,
  IPsStartWarmupRequestSchema,
  InboundAddDomainRequestSchema,
  InboundAddRouteRequestSchema,
  InboundCheckDomainRequestSchema,
  InboundDeleteDomainRequestSchema,
  InboundDeleteRouteRequestSchema,
  InboundDomainSchema,
  InboundDomainsRequestSchema,
  InboundDomainsResponseSchema,
  InboundRouteSchema,
  InboundRoutesRequestSchema,
  InboundRoutesResponseSchema,
  InboundSendRawRequestSchema,
  InboundSendRawResponseSchema,
  InboundUpdateRouteRequestSchema,
  MctemplatesInfoRequestSchema,
  MctemplatesInfoResponseSchema,
  MctemplatesListRequestSchema,
  MctemplatesListResponseSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesRenderResponseSchema,
  MctemplatesTimeSeriesRequestSchema,
  MctemplatesTimeSeriesResponseSchema,
  MessagesCancelScheduledRequestSchema,
  MessagesContentRequestSchema,
  MessagesContentResponseSchema,
  MessagesInfoRequestSchema,
  MessagesInfoResponseSchema,
  MessagesListScheduledRequestSchema,
  MessagesListScheduledResponseSchema,
  MessagesParseRequestSchema,
  MessagesParseResponseSchema,
  MessagesRescheduleRequestSchema,
  MessagesScheduledSchema,
  MessagesSearchRequestSchema,
  MessagesSearchResponseSchema,
  MessagesSearchTimeSeriesRequestSchema,
  MessagesSearchTimeSeriesResponseSchema,
  MessagesSendMcTemplateRequestSchema,
  MessagesSendRawRequestSchema,
  MessagesSendRequestSchema,
  MessagesSendResponseSchema,
  MessagesSendSmsRequestSchema,
  MessagesSendSmsResponseSchema,
  MessagesSendTemplateRequestSchema,
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataListResponseSchema,
  MetadataResponseDataSchema,
  MetadataUpdateRequestSchema,
  RejectsAddRequestSchema,
  RejectsAddResponseSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteResponseSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListResponseSchema,
  RejectsListSmsRequestSchema,
  RejectsListSmsResponseSchema,
  RejectsSmsRejectSchema,
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersDomainsResponseSchema,
  SendersInfoRequestSchema,
  SendersInfoResponseSchema,
  SendersListRequestSchema,
  SendersListResponseSchema,
  SendersSenderDomainSchema,
  SendersTimeSeriesRequestSchema,
  SendersTimeSeriesResponseSchema,
  SendersVerifyDomainRequestSchema,
  SendersVerifyDomainResponseSchema,
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsInfoResponseSchema,
  SubaccountsListRequestSchema,
  SubaccountsListResponseSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsSubaccountSchema,
  SubaccountsUpdateRequestSchema,
  TagsAllTimeSeriesRequestSchema,
  TagsAllTimeSeriesResponseSchema,
  TagsDeleteRequestSchema,
  TagsDeleteResponseSchema,
  TagsInfoRequestSchema,
  TagsInfoResponseSchema,
  TagsListRequestSchema,
  TagsListResponseSchema,
  TagsTimeSeriesRequestSchema,
  TagsTimeSeriesResponseSchema,
  TemplatesAddRequestSchema,
  TemplatesDeleteRequestSchema,
  TemplatesInfoRequestSchema,
  TemplatesListRequestSchema,
  TemplatesListResponseSchema,
  TemplatesPublishRequestSchema,
  TemplatesRenderRequestSchema,
  TemplatesRenderResponseSchema,
  TemplatesTemplateSchema,
  TemplatesTimeSeriesRequestSchema,
  TemplatesTimeSeriesResponseSchema,
  TemplatesUpdateRequestSchema,
  TrackingDomainSchema,
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  UrlsTrackingDomainsRequestSchema,
  UrlsTrackingDomainsResponseSchema,
  UsersInfoRequestSchema,
  UsersInfoResponseSchema,
  UsersPing2RequestSchema,
  UsersPing2ResponseSchema,
  UsersPingRequestSchema,
  UsersPingResponseSchema,
  UsersSendersRequestSchema,
  UsersSendersResponseSchema,
  WebhookSchema,
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksListResponseSchema,
  WebhooksUpdateRequestSchema,
} from './components'

export const contract = {
  postAllowlistsAdd: oc
    .route({
      method: 'POST',
      path: '/allowlists/add',
      tags: ['Allowlist'],
      summary: 'Add email to allowlist',
      description:
        'Adds an email to your email rejection allowlist. If the address is currently on your denylist, that denylist entry will be removed automatically.',
      successDescription: 'Success',
    })
    .input(AllowlistsAddRequestSchema)
    .output(AllowlistsAddResponseSchema),
  postAllowlistsList: oc
    .route({
      method: 'POST',
      path: '/allowlists/list',
      tags: ['Allowlist'],
      summary: 'List allowlist entries',
      description:
        'Retrieves your email rejection allowlist. You can provide an email address or search prefix to limit the results. Returns up to 1000 results.',
      successDescription: 'Success',
    })
    .input(AllowlistsListRequestSchema)
    .output(AllowlistsListResponseSchema),
  postAllowlistsDelete: oc
    .route({
      method: 'POST',
      path: '/allowlists/delete',
      tags: ['Allowlist'],
      summary: 'Remove email from allowlist',
      description: 'Removes an email address from the allowlist.',
      successDescription: 'Success',
    })
    .input(AllowlistsDeleteRequestSchema)
    .output(AllowlistsDeleteResponseSchema),
  postExportsInfo: oc
    .route({
      method: 'POST',
      path: '/exports/info',
      tags: ['Exports'],
      summary: 'Get export job information',
      description:
        'Returns information about an export job including status and download URL when complete.',
      successDescription: 'Success',
    })
    .input(ExportsInfoRequestSchema)
    .output(ExportSchema),
  postExportsList: oc
    .route({
      method: 'POST',
      path: '/exports/list',
      tags: ['Exports'],
      summary: 'List export jobs',
      description: 'Returns a list of all export jobs for the account.',
      successDescription: 'Success',
    })
    .input(ExportsListRequestSchema)
    .output(ExportsListResponseSchema),
  postExportsRejects: oc
    .route({
      method: 'POST',
      path: '/exports/rejects',
      tags: ['Exports'],
      summary: 'Export rejection blacklist',
      description:
        'Begins an export of your rejection blacklist. The blacklist will be exported to a zip archive containing a single file named rejects.csv.',
      successDescription: 'Success',
    })
    .input(ExportsRejectsRequestSchema)
    .output(ExportSchema),
  postExportsWhitelist: oc
    .route({
      method: 'POST',
      path: '/exports/whitelist',
      tags: ['Exports'],
      summary: 'Export rejection allowlist (legacy)',
      description:
        'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
      successDescription: 'Success',
    })
    .input(ExportsWhitelistRequestSchema)
    .output(ExportSchema),
  postExportsAllowlist: oc
    .route({
      method: 'POST',
      path: '/exports/allowlist',
      tags: ['Exports'],
      summary: 'Export rejection allowlist',
      description:
        'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
      successDescription: 'Success',
    })
    .input(ExportsAllowlistRequestSchema)
    .output(ExportSchema),
  postExportsActivity: oc
    .route({
      method: 'POST',
      path: '/exports/activity',
      tags: ['Exports'],
      summary: 'Export activity history',
      description:
        'Begins an export of your activity history. The activity will be exported to a zip archive containing a single file named activity.csv with message details and custom metadata fields.',
      successDescription: 'Success',
    })
    .input(ExportsActivityRequestSchema)
    .output(ExportSchema),
  postIpsList: oc
    .route({
      method: 'POST',
      path: '/ips/list',
      tags: ['IPs'],
      summary: 'List dedicated IPs',
      description: 'Lists your dedicated IPs.',
      successDescription: 'Success',
    })
    .input(IPsListRequestSchema)
    .output(IPsListResponseSchema),
  postIpsInfo: oc
    .route({
      method: 'POST',
      path: '/ips/info',
      tags: ['IPs'],
      summary: 'Get dedicated IP information',
      description: 'Retrieves information about a single dedicated IP.',
      successDescription: 'Success',
    })
    .input(IPsInfoRequestSchema)
    .output(IPSchema),
  postIpsProvision: oc
    .route({
      method: 'POST',
      path: '/ips/provision',
      tags: ['IPs'],
      summary: 'Request dedicated IP provisioning',
      description:
        'Requests an additional dedicated IP for your account. Accounts may have one outstanding request at any time, and provisioning requests are processed within 24 hours.',
      successDescription: 'Success',
    })
    .input(IPsProvisionRequestSchema)
    .output(IPsProvisionResponseSchema),
  postIpsStartWarmup: oc
    .route({
      method: 'POST',
      path: '/ips/start-warmup',
      tags: ['IPs'],
      summary: 'Start IP warmup process',
      description:
        'Begins the warmup process for a dedicated IP. During the warmup process, Mandrill will gradually increase the percentage of your mail that is sent over the warming-up IP, over a period of roughly 30 days. The rest of your mail will be sent over shared IPs or other dedicated IPs in the same pool.',
      successDescription: 'Success',
    })
    .input(IPsStartWarmupRequestSchema)
    .output(IPSchema),
  postIpsCancelWarmup: oc
    .route({
      method: 'POST',
      path: '/ips/cancel-warmup',
      tags: ['IPs'],
      summary: 'Cancel IP warmup process',
      description: 'Cancels the warmup process for a dedicated IP.',
      successDescription: 'Success',
    })
    .input(IPsCancelWarmupRequestSchema)
    .output(IPSchema),
  postIpsSetPool: oc
    .route({
      method: 'POST',
      path: '/ips/set-pool',
      tags: ['IPs'],
      summary: 'Move IP to different pool',
      description: 'Moves a dedicated IP to a different pool.',
      successDescription: 'Success',
    })
    .input(IPsSetPoolRequestSchema)
    .output(IPSchema),
  postIpsDelete: oc
    .route({
      method: 'POST',
      path: '/ips/delete',
      tags: ['IPs'],
      summary: 'Delete dedicated IP',
      description: 'Deletes a dedicated IP. This is permanent and cannot be undone.',
      successDescription: 'Success',
    })
    .input(IPsDeleteRequestSchema)
    .output(IPsDeleteResponseSchema),
  postIpsListPools: oc
    .route({
      method: 'POST',
      path: '/ips/list-pools',
      tags: ['IPs'],
      summary: 'List dedicated IP pools',
      description: 'Lists your dedicated IP pools.',
      successDescription: 'Success',
    })
    .input(IPsListPoolsRequestSchema)
    .output(IPsListPoolsResponseSchema),
  postIpsPoolInfo: oc
    .route({
      method: 'POST',
      path: '/ips/pool-info',
      tags: ['IPs'],
      summary: 'Get pool information',
      description: 'Describes a single dedicated IP pool.',
      successDescription: 'Success',
    })
    .input(IPsPoolInfoRequestSchema)
    .output(IPsPoolSchema),
  postIpsCreatePool: oc
    .route({
      method: 'POST',
      path: '/ips/create-pool',
      tags: ['IPs'],
      summary: 'Create dedicated IP pool',
      description:
        'Creates a pool and returns it. If a pool already exists with this name, no action will be performed.',
      successDescription: 'Success',
    })
    .input(IPsCreatePoolRequestSchema)
    .output(IPsPoolSchema),
  postIpsDeletePool: oc
    .route({
      method: 'POST',
      path: '/ips/delete-pool',
      tags: ['IPs'],
      summary: 'Delete dedicated IP pool',
      description:
        'Deletes a pool. A pool must be empty before you can delete it, and you cannot delete your default pool.',
      successDescription: 'Success',
    })
    .input(IPsDeletePoolRequestSchema)
    .output(IPsDeletePoolResponseSchema),
  postIpsCheckCustomDns: oc
    .route({
      method: 'POST',
      path: '/ips/check-custom-dns',
      tags: ['IPs'],
      summary: 'Test custom DNS configuration',
      description:
        'Tests whether a domain name is valid for use as the custom reverse DNS for a dedicated IP.',
      successDescription: 'Success',
    })
    .input(IPsCheckCustomDnsRequestSchema)
    .output(IPsCheckCustomDnsResponseSchema),
  postIpsSetCustomDns: oc
    .route({
      method: 'POST',
      path: '/ips/set-custom-dns',
      tags: ['IPs'],
      summary: 'Configure custom DNS for IP',
      description: 'Configures the custom DNS name for a dedicated IP.',
      successDescription: 'Success',
    })
    .input(IPsSetCustomDnsRequestSchema)
    .output(IPSchema),
  postInboundDomains: oc
    .route({
      method: 'POST',
      path: '/inbound/domains',
      tags: ['Inbound'],
      summary: 'List inbound domains',
      description: 'List the domains that have been configured for inbound delivery.',
      successDescription: 'Success',
    })
    .input(InboundDomainsRequestSchema)
    .output(InboundDomainsResponseSchema),
  postInboundAddDomain: oc
    .route({
      method: 'POST',
      path: '/inbound/add-domain',
      tags: ['Inbound'],
      summary: 'Add inbound domain',
      description: 'Add an inbound domain to your account.',
      successDescription: 'Success',
    })
    .input(InboundAddDomainRequestSchema)
    .output(InboundDomainSchema),
  postInboundCheckDomain: oc
    .route({
      method: 'POST',
      path: '/inbound/check-domain',
      tags: ['Inbound'],
      summary: 'Check domain settings',
      description:
        'Check the MX settings for an inbound domain. The domain must have already been added with the add-domain call.',
      successDescription: 'Success',
    })
    .input(InboundCheckDomainRequestSchema)
    .output(InboundDomainSchema),
  postInboundDeleteDomain: oc
    .route({
      method: 'POST',
      path: '/inbound/delete-domain',
      tags: ['Inbound'],
      summary: 'Delete inbound domain',
      description:
        'Delete an inbound domain from the account. All mail will stop routing for this domain immediately.',
      successDescription: 'Success',
    })
    .input(InboundDeleteDomainRequestSchema)
    .output(InboundDomainSchema),
  postInboundRoutes: oc
    .route({
      method: 'POST',
      path: '/inbound/routes',
      tags: ['Inbound'],
      summary: 'List mailbox routes',
      description: 'List the mailbox routes defined for an inbound domain.',
      successDescription: 'Success',
    })
    .input(InboundRoutesRequestSchema)
    .output(InboundRoutesResponseSchema),
  postInboundAddRoute: oc
    .route({
      method: 'POST',
      path: '/inbound/add-route',
      tags: ['Inbound'],
      summary: 'Add mailbox route',
      description: 'Add a new mailbox route to an inbound domain.',
      successDescription: 'Success',
    })
    .input(InboundAddRouteRequestSchema)
    .output(InboundRouteSchema),
  postInboundUpdateRoute: oc
    .route({
      method: 'POST',
      path: '/inbound/update-route',
      tags: ['Inbound'],
      summary: 'Update mailbox route',
      description:
        'Update the pattern or webhook of an existing inbound mailbox route. If null is provided for any fields, the values will remain unchanged.',
      successDescription: 'Success',
    })
    .input(InboundUpdateRouteRequestSchema)
    .output(InboundRouteSchema),
  postInboundDeleteRoute: oc
    .route({
      method: 'POST',
      path: '/inbound/delete-route',
      tags: ['Inbound'],
      summary: 'Delete mailbox route',
      description: 'Delete an existing inbound mailbox route.',
      successDescription: 'Success',
    })
    .input(InboundDeleteRouteRequestSchema)
    .output(InboundRouteSchema),
  postInboundSendRaw: oc
    .route({
      method: 'POST',
      path: '/inbound/send-raw',
      tags: ['Inbound'],
      summary: 'Send mime document',
      description:
        'Take a raw MIME document destined for a domain with inbound domains set up, and send it to the inbound hook exactly as if it had been sent over SMTP.',
      successDescription: 'Success',
    })
    .input(InboundSendRawRequestSchema)
    .output(InboundSendRawResponseSchema),
  postMctemplatesInfo: oc
    .route({
      method: 'POST',
      path: '/mctemplates/info',
      tags: ['MC Templates'],
      summary: 'Get Mailchimp Transactional template information',
      description:
        'Returns complete information about a Mailchimp Transactional template including draft and published versions',
      successDescription: 'Success',
    })
    .input(MctemplatesInfoRequestSchema)
    .output(MctemplatesInfoResponseSchema),
  postMctemplatesList: oc
    .route({
      method: 'POST',
      path: '/mctemplates/list',
      tags: ['MC Templates'],
      summary: 'List Mailchimp Transactional templates',
      description:
        'Returns a list of all Mailchimp Transactional templates for the authenticated user',
      successDescription: 'Success',
    })
    .input(MctemplatesListRequestSchema)
    .output(MctemplatesListResponseSchema),
  postMctemplatesRender: oc
    .route({
      method: 'POST',
      path: '/mctemplates/render',
      tags: ['MC Templates'],
      summary: 'Render a Mailchimp Transactional template',
      description: 'Renders a Mailchimp Transactional template with optional merge variables',
      successDescription: 'Success',
    })
    .input(MctemplatesRenderRequestSchema)
    .output(MctemplatesRenderResponseSchema),
  postMctemplatesTimeSeries: oc
    .route({
      method: 'POST',
      path: '/mctemplates/time-series',
      tags: ['MC Templates'],
      summary: 'Get Mailchimp Transactional template time series',
      description:
        'Returns hourly stats for the last 30 days for a Mailchimp Transactional template. Returns an empty array if the template exists but has never been used to send messages.',
      successDescription: 'Success',
    })
    .input(MctemplatesTimeSeriesRequestSchema)
    .output(MctemplatesTimeSeriesResponseSchema),
  postMessagesSend: oc
    .route({
      method: 'POST',
      path: '/messages/send',
      tags: ['Messages'],
      summary: 'Send a new transactional message through the Transactional API.',
      description:
        'Send a new transactional message through Mandrill\n\n<table class="simple top30 errors">\n     <thead><tr><th colspan="1">Note</th></tr></thead>\n     <tbody>\n         <tr>\n             <td class="param-desc">\n                 If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more.<br><br>Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored.<br><br>Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.<br><br>Learn more about <a href=\'https://mailchimp.com/developer/transactional/docs/authentication-delivery/#authentication\'>SPF and DKIM</a>, and <a href=\'https://mailchimp.com/developer/transactional/guides/send-first-email/#verify-domain-ownership\'>domain verification</a>\n             </td>\n         </tr>\n     </tbody>\n </table>',
      successDescription: 'Success',
    })
    .input(MessagesSendRequestSchema)
    .output(MessagesSendResponseSchema),
  postMessagesSendTemplate: oc
    .route({
      method: 'POST',
      path: '/messages/send-template',
      tags: ['Messages'],
      summary: 'Send a new transactional message using a template',
      description:
        'Send a new transactional message using a template. If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more. Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored. Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.',
      successDescription: 'Success',
    })
    .input(MessagesSendTemplateRequestSchema)
    .output(MessagesSendResponseSchema),
  postMessagesSendMcTemplate: oc
    .route({
      method: 'POST',
      path: '/messages/send-mc-template',
      tags: ['Messages'],
      summary: 'Send using Mailchimp template',
      description:
        'Send a new transactional message through Mandrill using a Mailchimp Transactional template.',
      successDescription: 'Success',
    })
    .input(MessagesSendMcTemplateRequestSchema)
    .output(MessagesSendResponseSchema),
  postMessagesSearch: oc
    .route({
      method: 'POST',
      path: '/messages/search',
      tags: ['Messages'],
      summary: 'Search recently sent messages',
      description:
        'Search recently sent messages and optionally narrow by date range, tags, senders, and API keys. Results can include both email and SMS messages. If no date range is specified, results within the last 7 days are returned.',
      successDescription: 'Success',
    })
    .input(MessagesSearchRequestSchema)
    .output(MessagesSearchResponseSchema),
  postMessagesSearchTimeSeries: oc
    .route({
      method: 'POST',
      path: '/messages/search-time-series',
      tags: ['Messages'],
      summary: 'Get time series data for message search',
      description:
        'Search the content of recently sent messages and return the aggregated hourly stats for matching messages.',
      successDescription: 'Success',
    })
    .input(MessagesSearchTimeSeriesRequestSchema)
    .output(MessagesSearchTimeSeriesResponseSchema),
  postMessagesInfo: oc
    .route({
      method: 'POST',
      path: '/messages/info',
      tags: ['Messages'],
      summary: 'Get information about a single sent message',
      description:
        'Returns detailed information about a single sent message. Can return either email or SMS message information depending on the message type.',
      successDescription: 'Success',
    })
    .input(MessagesInfoRequestSchema)
    .output(MessagesInfoResponseSchema),
  postMessagesContent: oc
    .route({
      method: 'POST',
      path: '/messages/content',
      tags: ['Messages'],
      summary: 'Get the full content of a sent message',
      description:
        'Returns the full content of a recently sent message. For email messages, includes HTML, text, and attachments. For SMS messages, includes text content and SMS-specific fields.',
      successDescription: 'Success',
    })
    .input(MessagesContentRequestSchema)
    .output(MessagesContentResponseSchema),
  postMessagesParse: oc
    .route({
      method: 'POST',
      path: '/messages/parse',
      tags: ['Messages'],
      summary: 'Parse a MIME message',
      description:
        'Parse the full MIME document for an email message, returning the content of the message broken into its constituent pieces.',
      successDescription: 'Success',
    })
    .input(MessagesParseRequestSchema)
    .output(MessagesParseResponseSchema),
  postMessagesSendRaw: oc
    .route({
      method: 'POST',
      path: '/messages/send-raw',
      tags: ['Messages'],
      summary: 'Send a raw MIME message through Mandrill',
      description:
        "Send a raw MIME document for a message, and send it exactly as if it were sent through Mandrill's SMTP servers.",
      successDescription: 'Success',
    })
    .input(MessagesSendRawRequestSchema)
    .output(MessagesSendResponseSchema),
  postMessagesListScheduled: oc
    .route({
      method: 'POST',
      path: '/messages/list-scheduled',
      tags: ['Messages'],
      summary: 'Get scheduled emails',
      description: 'Queries your scheduled emails.',
      successDescription: 'Success',
    })
    .input(MessagesListScheduledRequestSchema)
    .output(MessagesListScheduledResponseSchema),
  postMessagesCancelScheduled: oc
    .route({
      method: 'POST',
      path: '/messages/cancel-scheduled',
      tags: ['Messages'],
      summary: 'Cancel a scheduled email',
      description: 'Cancels a scheduled email.',
      successDescription: 'Success',
    })
    .input(MessagesCancelScheduledRequestSchema)
    .output(MessagesScheduledSchema),
  postMessagesReschedule: oc
    .route({
      method: 'POST',
      path: '/messages/reschedule',
      tags: ['Messages'],
      summary: 'Reschedule a scheduled email',
      description: 'Reschedules a scheduled email.',
      successDescription: 'Success',
    })
    .input(MessagesRescheduleRequestSchema)
    .output(MessagesScheduledSchema),
  postMessagesSendSms: oc
    .route({
      method: 'POST',
      path: '/messages/send-sms',
      tags: ['Messages'],
      summary: 'Send SMS message',
      description: 'Send a new SMS message through Mandrill',
      successDescription: 'Success',
    })
    .input(MessagesSendSmsRequestSchema)
    .output(MessagesSendSmsResponseSchema),
  postMetadataList: oc
    .route({
      method: 'POST',
      path: '/metadata/list',
      tags: ['Metadata'],
      summary: 'List custom metadata fields',
      description: 'Get the list of custom metadata fields indexed for the account',
      successDescription: 'Success',
    })
    .input(MetadataListRequestSchema)
    .output(MetadataListResponseSchema),
  postMetadataAdd: oc
    .route({
      method: 'POST',
      path: '/metadata/add',
      tags: ['Metadata'],
      summary: 'Add custom metadata field',
      description: 'Add a new custom metadata field to be indexed for the account',
      successDescription: 'Success',
    })
    .input(MetadataAddRequestSchema)
    .output(MetadataResponseDataSchema),
  postMetadataUpdate: oc
    .route({
      method: 'POST',
      path: '/metadata/update',
      tags: ['Metadata'],
      summary: 'Update custom metadata field',
      description: 'Update an existing custom metadata field',
      successDescription: 'Success',
    })
    .input(MetadataUpdateRequestSchema)
    .output(MetadataResponseDataSchema),
  postMetadataDelete: oc
    .route({
      method: 'POST',
      path: '/metadata/delete',
      tags: ['Metadata'],
      summary: 'Delete custom metadata field',
      description:
        'Delete an existing custom metadata field. Deletion is not instantaneous, and /metadata/list will continue to return the field until the asynchronous deletion process is complete.',
      successDescription: 'Success',
    })
    .input(MetadataDeleteRequestSchema)
    .output(MetadataResponseDataSchema),
  postRejectsAdd: oc
    .route({
      method: 'POST',
      path: '/rejects/add',
      tags: ['Rejects'],
      summary: 'Add email to rejection blacklist',
      description:
        'Adds an email to your email rejection denylist. Addresses that you add manually will never expire and there is no reputation penalty for removing them from your denylist. Attempting to denylist an address that has been whitelisted will have no effect.',
      successDescription: 'Success',
    })
    .input(RejectsAddRequestSchema)
    .output(RejectsAddResponseSchema),
  postRejectsAddSms: oc
    .route({
      method: 'POST',
      path: '/rejects/add-sms',
      tags: ['Rejects'],
      summary: 'Add phone number to SMS rejection denylist',
      description:
        'Adds a phone number to your SMS rejection denylist. Phone numbers that you add manually will never expire and there is no reputation penalty for removing them from your denylist.',
      successDescription: 'Success',
    })
    .input(RejectsAddSmsRequestSchema)
    .output(RejectsSmsRejectSchema),
  postRejectsList: oc
    .route({
      method: 'POST',
      path: '/rejects/list',
      tags: ['Rejects'],
      summary: 'List rejection blacklist entries',
      description:
        'Retrieves your email rejection denylist. You can provide an email address to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
      successDescription: 'Success',
    })
    .input(RejectsListRequestSchema)
    .output(RejectsListResponseSchema),
  postRejectsListSms: oc
    .route({
      method: 'POST',
      path: '/rejects/list-sms',
      tags: ['Rejects'],
      summary: 'List SMS rejection denylist entries',
      description:
        'Retrieves your SMS rejection denylist. You can provide a phone number to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
      successDescription: 'Success',
    })
    .input(RejectsListSmsRequestSchema)
    .output(RejectsListSmsResponseSchema),
  postRejectsDelete: oc
    .route({
      method: 'POST',
      path: '/rejects/delete',
      tags: ['Rejects'],
      summary: 'Delete email from rejection blacklist',
      description:
        'Deletes an email rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
      successDescription: 'Success',
    })
    .input(RejectsDeleteRequestSchema)
    .output(RejectsDeleteResponseSchema),
  postRejectsDeleteSms: oc
    .route({
      method: 'POST',
      path: '/rejects/delete-sms',
      tags: ['Rejects'],
      summary: 'Delete phone number from SMS rejection denylist',
      description:
        'Deletes an SMS rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
      successDescription: 'Success',
    })
    .input(RejectsDeleteSmsRequestSchema)
    .output(RejectsSmsRejectSchema),
  postSendersList: oc
    .route({
      method: 'POST',
      path: '/senders/list',
      tags: ['Senders'],
      summary: 'List senders used by this account',
      description: 'Return the senders that have tried to use this account.',
      successDescription: 'Success',
    })
    .input(SendersListRequestSchema)
    .output(SendersListResponseSchema),
  postSendersDomains: oc
    .route({
      method: 'POST',
      path: '/senders/domains',
      tags: ['Senders'],
      summary: 'List sender domains',
      description: 'Returns the sender domains that have been added to this account.',
      successDescription: 'Success',
    })
    .input(SendersDomainsRequestSchema)
    .output(SendersDomainsResponseSchema),
  postSendersAddDomain: oc
    .route({
      method: 'POST',
      path: '/senders/add-domain',
      tags: ['Senders'],
      summary: 'Add a sender domain',
      description:
        'Adds a sender domain to your account. Sender domains are added automatically as you send, but you can add them ahead of time.',
      successDescription: 'Success',
    })
    .input(SendersAddDomainRequestSchema)
    .output(SendersSenderDomainSchema),
  postSendersCheckDomain: oc
    .route({
      method: 'POST',
      path: '/senders/check-domain',
      tags: ['Senders'],
      summary: 'Check domain SPF and DKIM',
      description:
        "Checks the SPF and DKIM settings for a domain. If it isn't already added to your account, it will be added automatically.",
      successDescription: 'Success',
    })
    .input(SendersCheckDomainRequestSchema)
    .output(SendersSenderDomainSchema),
  postSendersVerifyDomain: oc
    .route({
      method: 'POST',
      path: '/senders/verify-domain',
      tags: ['Senders'],
      summary: 'Verify a sender domain by email',
      description: 'Sends a verification email in order to verify ownership of a domain.',
      successDescription: 'Success',
    })
    .input(SendersVerifyDomainRequestSchema)
    .output(SendersVerifyDomainResponseSchema),
  postSendersInfo: oc
    .route({
      method: 'POST',
      path: '/senders/info',
      tags: ['Senders'],
      summary: 'Get detailed information for a sender',
      description:
        'Return more detailed information about a single sender, including aggregates of recent stats.',
      successDescription: 'Success',
    })
    .input(SendersInfoRequestSchema)
    .output(SendersInfoResponseSchema),
  postSendersTimeSeries: oc
    .route({
      method: 'POST',
      path: '/senders/time-series',
      tags: ['Senders'],
      summary: 'Get hourly stats for a sender',
      description: 'Return the recent history (hourly stats for the last 30 days) for a sender.',
      successDescription: 'Success',
    })
    .input(SendersTimeSeriesRequestSchema)
    .output(SendersTimeSeriesResponseSchema),
  postSendersDeleteDomain: oc
    .route({
      method: 'POST',
      path: '/senders/delete-domain',
      tags: ['Senders'],
      summary: 'Delete a sender domain',
      description:
        'Deletes an unverified sender domain from your account. Verified domains cannot be deleted via API and require login confirmation.',
      successDescription: 'Success',
    })
    .input(SendersDeleteDomainRequestSchema)
    .output(SendersSenderDomainSchema),
  postSubaccountsList: oc
    .route({
      method: 'POST',
      path: '/subaccounts/list',
      tags: ['Subaccounts'],
      summary: 'List subaccounts',
      description:
        'Get the list of subaccounts defined for the account, optionally filtered by a prefix. Returns up to a maximum of 1,000 subaccounts.',
      successDescription: 'Success',
    })
    .input(SubaccountsListRequestSchema)
    .output(SubaccountsListResponseSchema),
  postSubaccountsAdd: oc
    .route({
      method: 'POST',
      path: '/subaccounts/add',
      tags: ['Subaccounts'],
      summary: 'Add a new subaccount',
      description:
        'Create a new subaccount with the specified configuration. The subaccount can be used to organize and track sending for different customers or purposes.',
      successDescription: 'Success',
    })
    .input(SubaccountsAddRequestSchema)
    .output(SubaccountsSubaccountSchema),
  postSubaccountsInfo: oc
    .route({
      method: 'POST',
      path: '/subaccounts/info',
      tags: ['Subaccounts'],
      summary: 'Get subaccount information',
      description:
        'Retrieve detailed information about a specific subaccount including sending statistics and configuration.',
      successDescription: 'Success',
    })
    .input(SubaccountsInfoRequestSchema)
    .output(SubaccountsInfoResponseSchema),
  postSubaccountsUpdate: oc
    .route({
      method: 'POST',
      path: '/subaccounts/update',
      tags: ['Subaccounts'],
      summary: 'Update an existing subaccount',
      description:
        'Update the configuration of an existing subaccount including name, notes, and custom quota settings.',
      successDescription: 'Success',
    })
    .input(SubaccountsUpdateRequestSchema)
    .output(SubaccountsSubaccountSchema),
  postSubaccountsDelete: oc
    .route({
      method: 'POST',
      path: '/subaccounts/delete',
      tags: ['Subaccounts'],
      summary: 'Delete a subaccount',
      description:
        'Delete an existing subaccount. Any email related to the subaccount will be saved, but stats will be removed and any future sending calls to this subaccount will fail.',
      successDescription: 'Success',
    })
    .input(SubaccountsDeleteRequestSchema)
    .output(SubaccountsSubaccountSchema),
  postSubaccountsPause: oc
    .route({
      method: 'POST',
      path: '/subaccounts/pause',
      tags: ['Subaccounts'],
      summary: 'Pause a subaccount',
      description:
        "Pause a subaccount's sending. Any future emails delivered to this subaccount will be queued for a maximum of 3 days until the subaccount is resumed.",
      successDescription: 'Success',
    })
    .input(SubaccountsPauseRequestSchema)
    .output(SubaccountsSubaccountSchema),
  postSubaccountsResume: oc
    .route({
      method: 'POST',
      path: '/subaccounts/resume',
      tags: ['Subaccounts'],
      summary: 'Resume a paused subaccount',
      description:
        "Resume a paused subaccount's sending. The subaccount will return to active status and queued emails will be processed.",
      successDescription: 'Success',
    })
    .input(SubaccountsResumeRequestSchema)
    .output(SubaccountsSubaccountSchema),
  postTagsList: oc
    .route({
      method: 'POST',
      path: '/tags/list',
      tags: ['Tags'],
      summary: 'List all user-defined tags',
      description: 'Return all of the user-defined tag information',
      successDescription: 'Success',
    })
    .input(TagsListRequestSchema)
    .output(TagsListResponseSchema),
  postTagsDelete: oc
    .route({
      method: 'POST',
      path: '/tags/delete',
      tags: ['Tags'],
      summary: 'Delete a tag permanently',
      description:
        "Deletes a tag permanently. Deleting a tag removes the tag from any messages that have been sent, and also deletes the tag's stats. There is no way to undo this operation, so use it carefully.",
      successDescription: 'Success',
    })
    .input(TagsDeleteRequestSchema)
    .output(TagsDeleteResponseSchema),
  postTagsInfo: oc
    .route({
      method: 'POST',
      path: '/tags/info',
      tags: ['Tags'],
      summary: 'Get detailed information about a tag',
      description:
        'Return more detailed information about a single tag, including aggregates of recent stats',
      successDescription: 'Success',
    })
    .input(TagsInfoRequestSchema)
    .output(TagsInfoResponseSchema),
  postTagsTimeSeries: oc
    .route({
      method: 'POST',
      path: '/tags/time-series',
      tags: ['Tags'],
      summary: 'Get time series data for a specific tag',
      description: 'Return the recent history (hourly stats for the last 30 days) for a tag',
      successDescription: 'Success',
    })
    .input(TagsTimeSeriesRequestSchema)
    .output(TagsTimeSeriesResponseSchema),
  postTagsAllTimeSeries: oc
    .route({
      method: 'POST',
      path: '/tags/all-time-series',
      tags: ['Tags'],
      summary: 'Get time series data for all tags',
      description: 'Return the recent history (hourly stats for the last 30 days) for all tags',
      successDescription: 'Success',
    })
    .input(TagsAllTimeSeriesRequestSchema)
    .output(TagsAllTimeSeriesResponseSchema),
  postTemplatesAdd: oc
    .route({
      method: 'POST',
      path: '/templates/add',
      tags: ['Templates'],
      summary: 'Add a new template',
      description: 'Creates a new email template with the specified content and settings.',
      successDescription: 'Success',
    })
    .input(TemplatesAddRequestSchema)
    .output(TemplatesTemplateSchema),
  postTemplatesInfo: oc
    .route({
      method: 'POST',
      path: '/templates/info',
      tags: ['Templates'],
      summary: 'Get template information',
      description: 'Retrieves information for an existing template.',
      successDescription: 'Success',
    })
    .input(TemplatesInfoRequestSchema)
    .output(TemplatesTemplateSchema),
  postTemplatesUpdate: oc
    .route({
      method: 'POST',
      path: '/templates/update',
      tags: ['Templates'],
      summary: 'Update an existing template',
      description:
        'Updates the code for an existing template. If null is provided for any fields, the values will remain unchanged.',
      successDescription: 'Success',
    })
    .input(TemplatesUpdateRequestSchema)
    .output(TemplatesTemplateSchema),
  postTemplatesPublish: oc
    .route({
      method: 'POST',
      path: '/templates/publish',
      tags: ['Templates'],
      summary: 'Publish a template',
      description:
        'Publishes the content for the template. Any new messages sent using this template will start using the content that was previously in draft.',
      successDescription: 'Success',
    })
    .input(TemplatesPublishRequestSchema)
    .output(TemplatesTemplateSchema),
  postTemplatesDelete: oc
    .route({
      method: 'POST',
      path: '/templates/delete',
      tags: ['Templates'],
      summary: 'Delete a template',
      description: 'Deletes an existing template.',
      successDescription: 'Success',
    })
    .input(TemplatesDeleteRequestSchema)
    .output(TemplatesTemplateSchema),
  postTemplatesList: oc
    .route({
      method: 'POST',
      path: '/templates/list',
      tags: ['Templates'],
      summary: 'List all templates',
      description: 'Returns a list of all templates available to this user.',
      successDescription: 'Success',
    })
    .input(TemplatesListRequestSchema)
    .output(TemplatesListResponseSchema),
  postTemplatesTimeSeries: oc
    .route({
      method: 'POST',
      path: '/templates/time-series',
      tags: ['Templates'],
      summary: 'Get template time series data',
      description: 'Returns the recent history (hourly stats for the last 30 days) for a template.',
      successDescription: 'Success',
    })
    .input(TemplatesTimeSeriesRequestSchema)
    .output(TemplatesTimeSeriesResponseSchema),
  postTemplatesRender: oc
    .route({
      method: 'POST',
      path: '/templates/render',
      tags: ['Templates'],
      summary: 'Render a template',
      description:
        'Injects content and merge variables into a template, returning the HTML that results.',
      successDescription: 'Success',
    })
    .input(TemplatesRenderRequestSchema)
    .output(TemplatesRenderResponseSchema),
  postUrlsTrackingDomains: oc
    .route({
      method: 'POST',
      path: '/urls/tracking-domains',
      tags: ['URLs'],
      summary: 'Get tracking domains',
      description: 'Get the list of tracking domains set up for your account',
      successDescription: 'Success',
    })
    .input(UrlsTrackingDomainsRequestSchema)
    .output(UrlsTrackingDomainsResponseSchema),
  postUrlsAddTrackingDomain: oc
    .route({
      method: 'POST',
      path: '/urls/add-tracking-domain',
      tags: ['URLs'],
      summary: 'Add tracking domain',
      description: 'Add a tracking domain to your account',
      successDescription: 'Success',
    })
    .input(UrlsAddTrackingDomainRequestSchema)
    .output(TrackingDomainSchema),
  postUrlsCheckTrackingDomain: oc
    .route({
      method: 'POST',
      path: '/urls/check-tracking-domain',
      tags: ['URLs'],
      summary: 'Check tracking domain',
      description:
        'Checks the CNAME settings for a tracking domain. The domain must have been added already with the add-tracking-domain call',
      successDescription: 'Success',
    })
    .input(UrlsCheckTrackingDomainRequestSchema)
    .output(TrackingDomainSchema),
  postUrlsDeleteTrackingDomain: oc
    .route({
      method: 'POST',
      path: '/urls/delete-tracking-domain',
      tags: ['URLs'],
      summary: 'Delete a tracking domain',
      description:
        'Deletes an unverified tracking domain from your account. Valid tracking domains cannot be deleted via API and require login confirmation.',
      successDescription: 'Success',
    })
    .input(UrlsDeleteTrackingDomainRequestSchema)
    .output(TrackingDomainSchema),
  postUsersInfo: oc
    .route({
      method: 'POST',
      path: '/users/info',
      tags: ['Users'],
      summary: 'Return the information about the API-connected user',
      description:
        'Returns user account information including username, reputation, quota, and historical sending stats',
      successDescription: 'Success',
    })
    .input(UsersInfoRequestSchema)
    .output(UsersInfoResponseSchema),
  postUsersPing: oc
    .route({
      method: 'POST',
      path: '/users/ping',
      tags: ['Users'],
      summary: 'Validate an API key and respond to a ping',
      description: "Returns 'PONG!'.",
      successDescription: 'Success',
    })
    .input(UsersPingRequestSchema)
    .output(UsersPingResponseSchema),
  postUsersPing2: oc
    .route({
      method: 'POST',
      path: '/users/ping2',
      tags: ['Users'],
      summary: 'Validate an API key and respond to a ping (strict JSON parser version)',
      description: 'Validate an API key and respond to a ping (strict JSON parser version)',
      successDescription: 'Success',
    })
    .input(UsersPing2RequestSchema)
    .output(UsersPing2ResponseSchema),
  postUsersSenders: oc
    .route({
      method: 'POST',
      path: '/users/senders',
      tags: ['Users'],
      summary: 'Return the senders that have tried to use this account',
      description:
        'Returns an array of sender data for each sending address used by the account, both verified and unverified',
      successDescription: 'Success',
    })
    .input(UsersSendersRequestSchema)
    .output(UsersSendersResponseSchema),
  postWebhooksList: oc
    .route({
      method: 'POST',
      path: '/webhooks/list',
      tags: ['Webhooks'],
      summary: 'Get the list of all webhooks',
      description: 'Get the list of all webhooks defined for this account',
      successDescription: 'Success',
    })
    .input(WebhooksListRequestSchema)
    .output(WebhooksListResponseSchema),
  postWebhooksAdd: oc
    .route({
      method: 'POST',
      path: '/webhooks/add',
      tags: ['Webhooks'],
      summary: 'Add a new webhook',
      description: 'Create a new webhook to receive event notifications',
      successDescription: 'Success',
    })
    .input(WebhooksAddRequestSchema)
    .output(WebhookSchema),
  postWebhooksInfo: oc
    .route({
      method: 'POST',
      path: '/webhooks/info',
      tags: ['Webhooks'],
      summary: 'Get webhook information',
      description: 'Get the data about an existing webhook',
      successDescription: 'Success',
    })
    .input(WebhooksInfoRequestSchema)
    .output(WebhookSchema),
  postWebhooksUpdate: oc
    .route({
      method: 'POST',
      path: '/webhooks/update',
      tags: ['Webhooks'],
      summary: 'Update an existing webhook',
      description: 'Update the configuration of an existing webhook',
      successDescription: 'Success',
    })
    .input(WebhooksUpdateRequestSchema)
    .output(WebhookSchema),
  postWebhooksDelete: oc
    .route({
      method: 'POST',
      path: '/webhooks/delete',
      tags: ['Webhooks'],
      summary: 'Delete an existing webhook',
      description: 'Remove a webhook from the account',
      successDescription: 'Success',
    })
    .input(WebhooksDeleteRequestSchema)
    .output(WebhookSchema),
}
