import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAccount: oc.route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Get account',
  }),
  postAccount: oc
    .route({
      method: 'POST',
      path: '/account',
      tags: ['Account'],
      summary: 'Create a new account',
      description: "**Note:** *Authentication isn't required to create a new account.*",
    })
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Your country.'),
        password: type('string').describe('Your password.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    ),
  putAccount: oc
    .route({ method: 'PUT', path: '/account', tags: ['Account'], summary: 'Update Account' })
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Your country.'),
        password: type('string').describe('Your password.'),
        'private_uploads?': type('number').describe('Set the private uploads flag. 0 or 1 only.'),
        'setting_sms_hide_business_name?': type('number').describe(
          'Set the private uploads flag. 0 or 1 only.',
        ),
        'setting_sms_hide_your_number?': type('number').describe(
          'Set the private uploads flag. 0 or 1 only.',
        ),
        timezone: type('string').describe('Timezone.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    ),
  putAccountVerifySend: oc
    .route({
      method: 'PUT',
      path: '/account-verify/send',
      tags: ['Account'],
      summary: 'Send account activation token',
    })
    .input(type({ 'country?': 'string', 'type?': 'string', 'user_phone?': 'string' })),
  putAccountVerifyVerifyActivationToken: oc
    .route({
      method: 'PUT',
      path: '/account-verify/verify/{activation_token}',
      tags: ['Account'],
      summary: 'Verify new account',
    })
    .input(type({ activation_token: type('string') })),
  getAccountUsageYearMonthType: oc
    .route({
      method: 'GET',
      path: '/account/usage/{year}/{month}/{type}',
      tags: ['Account'],
      summary: 'Account Usage',
    })
    .input(
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string'),
      }),
    ),
  getAutomationsEmailReceipt: oc.route({
    method: 'GET',
    path: '/automations/email/receipt',
    tags: ['Automation Rules'],
    summary: 'List Rules',
  }),
  postAutomationsEmailReceipt: oc
    .route({
      method: 'POST',
      path: '/automations/email/receipt',
      tags: ['Automation Rules'],
      summary: 'Create a New Rule',
    })
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe('Match Type. 0=All reports.'),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
  getAutomationsEmailReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/email/receipt/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putAutomationsEmailReceiptRuleId: oc
    .route({
      method: 'PUT',
      path: '/automations/email/receipt/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Update a Rule',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'action?': type('string').describe('Action.'),
        'action_address?': type('string').describe('Action Address.'),
        'enabled?': type('number').describe('Enabled.'),
        'match_type?': type('number').describe('Match Type. 0=All reports.'),
        'rule_name?': type('string').describe('Rule Name.'),
      }),
    ),
  deleteAutomationsEmailReceiptRuleId: oc
    .route({
      method: 'DELETE',
      path: '/automations/email/receipt/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Delete a Rule',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getAutomationsFaxInbound: oc.route({
    method: 'GET',
    path: '/automations/fax/inbound',
    tags: ['Automation Rules'],
    summary: 'List rules',
  }),
  postAutomationsFaxInbound: oc
    .route({
      method: 'POST',
      path: '/automations/fax/inbound',
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
    })
    .input(
      type({
        action: type('string').describe('Action'),
        action_address: type('string').describe('Action Address'),
        dedicated_number: type('string').describe('Decicated Number'),
        enabled: type('number').describe('Enable'),
        rule_name: type('string').describe('Rule Name'),
      }),
    ),
  getAutomationsFaxInboundInboundRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/fax/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putAutomationsFaxInboundInboundRuleId: oc
    .route({
      method: 'PUT',
      path: '/automations/fax/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Update a rule',
    })
    .input(
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        action: type('string').describe('Action'),
        action_address: type('string').describe('Action Address'),
        dedicated_number: type('string').describe('Decicated Number'),
        enabled: type('number').describe('Enable'),
        rule_name: type('string').describe('Rule Name'),
      }),
    ),
  deleteAutomationsFaxInboundInboundRuleId: oc
    .route({
      method: 'DELETE',
      path: '/automations/fax/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Delete a rule',
    })
    .input(
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getAutomationsFaxReceipts: oc.route({
    method: 'GET',
    path: '/automations/fax/receipts',
    tags: ['Automation Rules'],
    summary: 'List Rules',
  }),
  postAutomationsFaxReceipts: oc
    .route({
      method: 'POST',
      path: '/automations/fax/receipts',
      tags: ['Automation Rules'],
      summary: 'Create a New Rule',
    })
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe('Match Type. 0=All reports.'),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
  getAutomationsFaxReceiptsRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/fax/receipts/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putAutomationsFaxReceiptsRuleId: oc
    .route({
      method: 'PUT',
      path: '/automations/fax/receipts/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Update a Rule',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'action?': type('string').describe('Action.'),
        'action_address?': type('string').describe('Action Address.'),
        'enabled?': type('number').describe('Enabled.'),
        'match_type?': type('number').describe('Match Type. 0=All reports.'),
        'rule_name?': type('string').describe('Rule Name.'),
      }),
    ),
  deleteAutomationsFaxReceiptsRuleId: oc
    .route({
      method: 'DELETE',
      path: '/automations/fax/receipts/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Delete a Rule',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getAutomationsSmsInbound: oc.route({
    method: 'GET',
    path: '/automations/sms/inbound',
    tags: ['Automation Rules'],
    summary: 'List rules',
  }),
  postAutomationsSmsInbound: oc
    .route({
      method: 'POST',
      path: '/automations/sms/inbound/',
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
    })
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        dedicated_number: type('number').describe('Dedicated Number.'),
        enabled: type('number').describe('Enabled.'),
        message_search_term: type('string').describe('Message Search Term.'),
        message_search_type: type('number').describe(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
  getAutomationsSmsInboundInboundRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/sms/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putAutomationsSmsInboundInboundRuleId: oc
    .route({
      method: 'PUT',
      path: '/automations/sms/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Update a rule',
    })
    .input(
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        dedicated_number: type('string').describe('Dedicated Number'),
        enabled: type('number').describe('Enabled.'),
        message_search_term: type('string').describe('Message Search Term.'),
        message_search_type: type('number').describe(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
      }),
    ),
  deleteAutomationsSmsInboundInboundRuleId: oc
    .route({
      method: 'DELETE',
      path: '/automations/sms/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Delete a rule',
    })
    .input(
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getAutomationsSmsReceipts: oc.route({
    method: 'GET',
    path: '/automations/sms/receipts',
    tags: ['Automation Rules'],
    summary: 'List rules',
  }),
  postAutomationsSmsReceipts: oc
    .route({
      method: 'POST',
      path: '/automations/sms/receipts',
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
    })
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
  getAutomationsSmsReceiptsReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/sms/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putAutomationsSmsReceiptsReceiptRuleId: oc
    .route({
      method: 'PUT',
      path: '/automations/sms/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Update a rule',
    })
    .input(
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
  deleteAutomationsSmsReceiptsReceiptRuleId: oc
    .route({
      method: 'DELETE',
      path: '/automations/sms/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Delete a rule',
    })
    .input(
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getAutomationsVoiceReceipts: oc.route({
    method: 'GET',
    path: '/automations/voice/receipts',
    tags: ['Automation Rules'],
    summary: 'List rules',
  }),
  postAutomationsVoiceReceipts: oc
    .route({
      method: 'POST',
      path: '/automations/voice/receipts',
      tags: ['Automation Rules'],
      summary: 'Create a new rule',
    })
    .input(
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
  getAutomationsVoiceReceiptsReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/voice/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putAutomationsVoiceReceiptsReceiptRuleId: oc
    .route({
      method: 'PUT',
      path: '/automations/voice/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Update a rule',
    })
    .input(
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
  deleteAutomationsVoiceReceiptsReceiptRuleId: oc
    .route({
      method: 'DELETE',
      path: '/automations/voice/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Delete a rule',
    })
    .input(
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getContactSuggestions: oc.route({
    method: 'GET',
    path: '/contact-suggestions',
    tags: ['Contact Suggestions'],
    summary: 'List Contact Suggestions',
  }),
  getCountries: oc.route({
    method: 'GET',
    path: '/countries',
    tags: ['Countries'],
    summary: 'Get all Countries',
  }),
  getDeliveryIssues: oc.route({
    method: 'GET',
    path: '/delivery-issues',
    tags: ['Delivery Issues'],
    summary: 'Get Delivery Issues',
  }),
  postDeliveryIssues: oc
    .route({
      method: 'POST',
      path: '/delivery-issues',
      tags: ['Delivery Issues'],
      summary: 'Create Delivery Issue',
    })
    .input(
      type({
        'client_comments?': type('string').describe("The user's comments."),
        description: type('string').describe('The description of the message.'),
        email_address: type('string').describe("The user's email address."),
        message_id: type('string').describe('The message id of the message.'),
        type: type('string').describe(
          'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
        ),
      }),
    ),
  getEmailCampaigns: oc.route({
    method: 'GET',
    path: '/email-campaigns',
    tags: ['Email Marketing'],
    summary: 'Get All Email Campaigns',
  }),
  postEmailCampaignsPrice: oc
    .route({
      method: 'POST',
      path: '/email-campaigns/price',
      tags: ['Email Marketing'],
      summary: 'Calculate Price',
    })
    .input(
      type({
        from_email_address_id: type('number').describe('The allowed email address id.'),
        from_name: type('string').describe('The name that will appear on the email.'),
        list_id: type('number').describe('The list id you want to access.'),
        name: type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        subject: type('string').describe('The subject of the email campaign.'),
        template_id: type('number').describe('The template id you want to use.'),
      }),
    ),
  postEmailCampaignsSend: oc
    .route({
      method: 'POST',
      path: '/email-campaigns/send',
      tags: ['Email Marketing'],
      summary: 'Create Email Campaign',
    })
    .input(
      type({
        from_email_address_id: type('number').describe('The allowed email address id.'),
        from_name: type('string').describe('The name that will appear on the email.'),
        list_id: type('number').describe('The list id you want to access.'),
        name: type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        subject: type('string').describe('The subject of the email campaign.'),
        template_id: type('number').describe('The template id you want to use.'),
      }),
    ),
  getEmailCampaignsCampaignIdHistory: oc
    .route({
      method: 'GET',
      path: '/email-campaigns/{campaign_id}/history',
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Campaign History',
    })
    .input(
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getEmailCampaignsEmailCampaignId: oc
    .route({
      method: 'GET',
      path: '/email-campaigns/{email_campaign_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Campaign',
    })
    .input(
      type({
        email_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putEmailCampaignsEmailCampaignId: oc
    .route({
      method: 'PUT',
      path: '/email-campaigns/{email_campaign_id}',
      tags: ['Email Marketing'],
      summary: 'Update Email Campaign',
    })
    .input(
      type({
        email_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'from_email_address_id?': type('number').describe('The allowed email address id.'),
        'from_name?': type('string').describe('The name that will appear on the email.'),
        'list_id?': type('number').describe('The list id you want to access.'),
        'name?': type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'subject?': type('string').describe('The subject of the email campaign.'),
        'template_id?': type('number').describe('The template id you want to use.'),
      }),
    ),
  putEmailCampaignsEmailCampaignIdCancel: oc
    .route({
      method: 'PUT',
      path: '/email-campaigns/{email_campaign_id}/cancel',
      tags: ['Email Marketing'],
      summary: 'Cancel Email Campaign',
    })
    .input(
      type({
        email_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putEmailAddressVerifyEmailAddressIdSend: oc
    .route({
      method: 'PUT',
      path: '/email/address-verify/{email_address_id}/send',
      tags: ['Email Marketing'],
      summary: 'Send Verification Token',
    })
    .input(
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putEmailAddressVerifyEmailAddressIdVerifyActivationToken: oc
    .route({
      method: 'PUT',
      path: '/email/address-verify/{email_address_id}/verify/{activation_token}',
      tags: ['Email Marketing'],
      summary: 'Verify Allowed Email Address',
    })
    .input(
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        activation_token: type('string'),
      }),
    ),
  getEmailAddresses: oc.route({
    method: 'GET',
    path: '/email/addresses',
    tags: ['Email Marketing'],
    summary: 'Get All Allowed Email Addresses',
  }),
  postEmailAddresses: oc
    .route({
      method: 'POST',
      path: '/email/addresses',
      tags: ['Email Marketing'],
      summary: 'Create Allowed Email Address',
    })
    .input(
      type({
        'Body?': type('string').describe('{\n    "email_address" : "test222@user.com"\n}'),
        email_address: type('string').describe('Your email.'),
      }),
    ),
  getEmailAddressesEmailAddressId: oc
    .route({
      method: 'GET',
      path: '/email/addresses/{email_address_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Allowed Email Address',
    })
    .input(
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteEmailAddressesEmailAddressId: oc
    .route({
      method: 'DELETE',
      path: '/email/addresses/{email_address_id}',
      tags: ['Email Marketing'],
      summary: 'Delete Allowed Email Address',
    })
    .input(
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getEmailHistory: oc.route({
    method: 'GET',
    path: '/email/history',
    tags: ['Transactional Email'],
    summary: 'Email History',
  }),
  getEmailHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/email/history/export?filename={filename}',
      tags: ['Transactional Email'],
      summary: 'Export History',
    })
    .input(type({ filename: type('string') })),
  getEmailMasterTemplates: oc.route({
    method: 'GET',
    path: '/email/master-templates',
    tags: ['Email Marketing'],
    summary: 'Get All Master Email Templates',
  }),
  getEmailMasterTemplatesCategories: oc.route({
    method: 'GET',
    path: '/email/master-templates-categories',
    tags: ['Email Marketing'],
    summary: 'Get All Master Template Categories',
  }),
  getEmailMasterTemplatesCategoriesCategoryId: oc
    .route({
      method: 'GET',
      path: '/email/master-templates-categories/{category_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Template Category',
    })
    .input(type({ category_id: type('string') })),
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates: oc
    .route({
      method: 'GET',
      path: '/email/master-templates-categories/{category_id}/master-templates',
      tags: ['Email Marketing'],
      summary: 'Get All Templates For Category',
    })
    .input(type({ category_id: type('string') })),
  getEmailMasterTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/email/master-templates/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Master Template',
    })
    .input(type({ template_id: type('string') })),
  postEmailPrice: oc
    .route({
      method: 'POST',
      path: '/email/price',
      tags: ['Transactional Email'],
      summary: 'Email Price',
    })
    .input(
      type({
        attachments: type('unknown[]').describe(
          'The attachments of the email. See sample request for more details.',
        ),
        'bcc?': type('unknown[]').describe(
          'The bcc of the email. See sample request for more details.',
        ),
        body: type('string').describe('The content of the email.'),
        'cc?': type('unknown[]').describe(
          'The cc of the email. See sample request for more details.',
        ),
        'from.email_address_id': type('number').describe("The sender's email address id."),
        'from.name?': type('string').describe("The sender's name."),
        subject: type('string').describe('The subject of the email.'),
        to: type('unknown[]').describe(
          'The recipients of the email. See sample request for more details.',
        ),
      }),
    ),
  postEmailReceipts: oc
    .route({
      method: 'POST',
      path: '/email/receipts',
      tags: ['Transactional Email'],
      summary: 'Add a Test Delivery Receipt',
    })
    .input(
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    ),
  postEmailSend: oc
    .route({
      method: 'POST',
      path: '/email/send',
      tags: ['Transactional Email'],
      summary: 'Email Send',
    })
    .input(
      type({
        'attachments?': type('unknown[]').describe('The attachments of the email.'),
        'bcc?': type('unknown[]').describe(
          'The bcc of the email. Follows the same structure as `to`.',
        ),
        body: type('string').describe('The content of the email.'),
        'cc?': type('unknown[]').describe(
          'The cc of the email. Follows the same structure as `to`.',
        ),
        'from.email_address_id': type('number').describe("The sender's email address ID."),
        'from.name?': type('string').describe("The sender's name."),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        to: type('unknown[]').describe('The recipients of the email.'),
      }),
    ),
  getEmailTemplates: oc.route({
    method: 'GET',
    path: '/email/templates',
    tags: ['Email Marketing'],
    summary: 'Get All Email Templates',
  }),
  postEmailTemplates: oc
    .route({
      method: 'POST',
      path: '/email/templates',
      tags: ['Email Marketing'],
      summary: 'Create New Email Template from Master Template',
    })
    .input(
      type({
        template_id_master: type('number').describe(
          'The ID of the master template you want to base on.',
        ),
        template_name: type('string').describe('The intended name for the new template.'),
      }),
    ),
  postEmailTemplatesImagesTemplateId: oc
    .route({
      method: 'POST',
      path: '/email/templates-images/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Upload Image to Specific Template',
    })
    .input(
      type({
        template_id: type('string'),
        'image?': type('string').describe('Uploads your selected image file.'),
        'url?': type('string').describe('Uploads the image from the supplied URL.'),
      }),
    ),
  getEmailTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/email/templates/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Template',
    })
    .input(
      type({
        template_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putEmailTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/email/templates/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Update an Email Template',
    })
    .input(
      type({
        template_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        body: type('string').describe('Your template body.'),
        template_name: type('string').describe('The intended name for the new template.'),
      }),
    ),
  deleteEmailTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/email/templates/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Delete Email Template',
    })
    .input(
      type({
        template_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getFaxHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/fax/history/export?filename={filename}',
      tags: ['Fax'],
      summary: 'Export Fax History',
    })
    .input(type({ filename: type('string') })),
  getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy: oc
    .route({
      method: 'GET',
      path: '/fax/history?date_from={date_from}&date_to={date_to}&q={q}&order_by={order_by}',
      tags: ['Fax'],
      summary: 'Get Fax History',
      description: 'Get a list of Fax History.',
    })
    .input(
      type({
        date_from: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        date_to: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        q: type('string'),
        order_by: type('string'),
      }),
    ),
  postFaxPrice: oc
    .route({ method: 'POST', path: '/fax/price', tags: ['Fax'], summary: 'Calculate Price' })
    .input(
      type({
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        messages: type('unknown[]').describe('Your messages.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
  getFaxReceipts: oc.route({
    method: 'GET',
    path: '/fax/receipts',
    tags: ['Fax'],
    summary: 'List of Fax Delivery Receipts',
  }),
  postFaxReceipts: oc
    .route({
      method: 'POST',
      path: '/fax/receipts',
      tags: ['Fax'],
      summary: 'Add a Test Delivery Receipt',
    })
    .input(
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    ),
  putFaxReceiptsRead: oc
    .route({
      method: 'PUT',
      path: '/fax/receipts-read',
      tags: ['Fax'],
      summary: 'Mark Fax Delivery Receipts as read',
    })
    .input(
      type({
        'date_before?': type('number').describe(
          'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        ),
      }),
    ),
  getFaxReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/fax/receipts/{message_id}',
      tags: ['Fax'],
      summary: 'Get a Specific Fax Delivery Receipt',
    })
    .input(type({ message_id: type('string') })),
  postFaxSend: oc
    .route({
      method: 'POST',
      path: '/fax/send',
      tags: ['Fax'],
      summary: 'Send Fax',
      description:
        '**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/fax/send` endpoint.',
    })
    .input(
      type({
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        messages: type('unknown[]').describe('Your messages.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
  putForgotPassword: oc
    .route({
      method: 'PUT',
      path: '/forgot-password',
      tags: ['Forgot Account'],
      summary: 'Forgot Password',
    })
    .input(type({ username: type('string').describe('Your username.') })),
  putForgotPasswordVerify: oc
    .route({
      method: 'PUT',
      path: '/forgot-password/verify',
      tags: ['Forgot Account'],
      summary: 'Verify Forgot Password',
    })
    .input(
      type({
        activation_token: type('string').describe('Your email activation token.'),
        password: type('string').describe('Your new password.'),
        subaccount_id: type('number').describe('Your subaccount id.'),
      }),
    ),
  putForgotUsername: oc
    .route({
      method: 'PUT',
      path: '/forgot-username',
      tags: ['Forgot Account'],
      summary: 'Forgot Username',
    })
    .input(
      type({
        'country?': type('string').describe(
          'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
        ),
        'email?': type('string').describe(
          'Your email. This is required if phone_number is not present.',
        ),
        'phone_number?': type('number').describe(
          'Your phone number. This is required if email is not present.',
        ),
      }),
    ),
  getLists: oc.route({
    method: 'GET',
    path: '/lists',
    tags: ['Contact Lists'],
    summary: 'Get all Contact Lists',
  }),
  postLists: oc
    .route({
      method: 'POST',
      path: '/lists',
      tags: ['Contact Lists'],
      summary: 'Create a new contact list',
    })
    .input(type({ list_name: type('string').describe('Your contact list name.') })),
  putListsFromListIdContactsContactIdToListId: oc
    .route({
      method: 'PUT',
      path: '/lists/{from_list_id}/contacts/{contact_id}/{to_list_id}',
      tags: ['Contacts'],
      summary: 'Transfer a Contact',
      description: 'Transfers a specific contact to another list.',
    })
    .input(
      type({
        from_list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        to_list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getListsListId: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}',
      tags: ['Contact Lists'],
      summary: 'Get a specific contact list',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putListsListId: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}',
      tags: ['Contact Lists'],
      summary: 'Update a specific contact list',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'list_name?': type('string').describe('Your new contact list name.'),
      }),
    ),
  deleteListsListId: oc
    .route({
      method: 'DELETE',
      path: '/lists/{list_id}',
      tags: ['Contact Lists'],
      summary: 'Delete a specific contact list',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getListsListIdContacts: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}/contacts',
      tags: ['Contacts'],
      summary: 'Get all Contacts in a List',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postListsListIdContacts: oc
    .route({
      method: 'POST',
      path: '/lists/{list_id}/contacts',
      tags: ['Contacts'],
      summary: 'Create a new contact',
      description:
        'Note that the fields `phone_number`, `fax_number` and email` are all optional; however at least one of them must be specified, otherwise the API call will fail.',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'address_city?': type('string').describe('Contact city.'),
        'address_country?': type('string').describe(
          'Contact two-letter country code defined in ISO 3166.',
        ),
        'address_line_1?': type('string').describe('Contact address line 1.'),
        'address_line_2?': type('string').describe('Contact address line 2.'),
        'address_postal_code?': type('string').describe('Contact postal code.'),
        'address_state?': type('string').describe('Contact state.'),
        'custom_1?': type('string').describe('Contact custom 1 text.'),
        'custom_2?': type('string').describe('Contact custom 2 text.'),
        'custom_3?': type('string').describe('Contact custom 3 text.'),
        'custom_4?': type('string').describe('Contact custom 4 text.'),
        'email?': type('string').describe('Contact email.'),
        'fax_number?': type('string').describe('Contact fax number.'),
        'first_name?': type('string').describe('Contact firstname.'),
        'last_name?': type('string').describe('Contact lastname.'),
        'organization_name?': type('string').describe('Your organization name.'),
        phone_number: type('string').describe('Contact phone number in E.164 format.'),
      }),
    ),
  getListsListIdContactsContactId: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}/contacts/{contact_id}',
      tags: ['Contacts'],
      summary: 'Get a specific contact',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putListsListIdContactsContactId: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}/contacts/{contact_id}',
      tags: ['Contacts'],
      summary: 'Update a specific contact',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'address_city?': type('string').describe('Contact city.'),
        'address_country?': type('string').describe(
          'Contact two-letter country code defined in ISO 3166.',
        ),
        'address_line_1?': type('string').describe('Contact address line 1.'),
        'address_line_2?': type('string').describe('Contact address line 2.'),
        'address_postal_code?': type('string').describe('Contact postal code.'),
        'address_state?': type('string').describe('Contact state.'),
        'custom_1?': type('string').describe('Contact custom 1 text.'),
        'custom_2?': type('string').describe('Contact custom 2 text.'),
        'custom_3?': type('string').describe('Contact custom 3 text.'),
        'custom_4?': type('string').describe('Contact custom 4 text.'),
        'email?': type('string').describe('Contact email.'),
        'fax_number?': type('string').describe('Contact fax number.'),
        'first_name?': type('string').describe('Contact firstname.'),
        'last_name?': type('string').describe('Contact lastname.'),
        'organization_name?': type('string').describe('Contact organization name.'),
        'phone_number?': type('string').describe('Contact phone number in E.164 format.'),
      }),
    ),
  deleteListsListIdContactsContactId: oc
    .route({
      method: 'DELETE',
      path: '/lists/{list_id}/contacts/{contact_id}',
      tags: ['Contacts'],
      summary: 'Delete a specific contact',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getListsListIdExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}/export?filename={filename}',
      tags: ['Contact Lists'],
      summary: 'Export Contacts List',
    })
    .input(type({ filename: type('string'), list_id: type('string') })),
  postListsListIdImport: oc
    .route({
      method: 'POST',
      path: '/lists/{list_id}/import',
      tags: ['Contact Lists'],
      summary: 'Import Contacts to List',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        field_order: type('unknown[]').describe('Your field order for your contact import file.'),
        file_url: type('string').describe('Path to your CSV import file.'),
      }),
    ),
  postListsListIdImportCsvPreview: oc
    .route({
      method: 'POST',
      path: '/lists/{list_id}/import-csv-preview',
      tags: ['Contact Lists'],
      summary: 'Show CSV Import File Preview',
      description: 'Show first row of the csv import file.',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        file_url: type('string').describe('Path to your CSV import file.'),
      }),
    ),
  getListsListIdImportFields: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}/import-fields',
      tags: ['Contact Lists'],
      summary: 'Get List of Acceptable Import Fields',
    })
    .input(type({ list_id: type('string') })),
  putListsListIdRemoveDuplicates: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}/remove-duplicates',
      tags: ['Contact Lists'],
      summary: 'Remove Duplicate Contacts',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        fields: type('unknown[]').describe("List of Contact's fields to be used for checking."),
      }),
    ),
  putListsListIdRemoveOptedOutContactsOptOutListId: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}/remove-opted-out-contacts/{opt_out_list_id}',
      tags: ['Contacts'],
      summary: 'Remove Opted Out Contacts',
    })
    .input(
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        opt_out_list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putMmsCancelAll: oc.route({
    method: 'PUT',
    path: '/mms/cancel-all',
    tags: ['MMS'],
    summary: 'Cancel All MMS',
  }),
  getMmsHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/mms/history/export?filename={filename}',
      tags: ['MMS'],
      summary: 'Export MMS History',
    })
    .input(type({ filename: type('string') })),
  getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/mms/history?q={q}&order_by={order_by}&date_from={date_from}&date_to={date_to}',
      tags: ['MMS'],
      summary: 'Get MMS History',
    })
    .input(
      type({
        q: type('string'),
        order_by: type('string'),
        date_from: type('string'),
        date_to: type('string'),
      }),
    ),
  postMmsPrice: oc
    .route({ method: 'POST', path: '/mms/price', tags: ['MMS'], summary: 'Get Price' })
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        media_file: type('string').describe('Media file you want to send.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        subject: type('string').describe('Subject line. Maximum 20 characters.'),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
  getMmsReceipts: oc.route({
    method: 'GET',
    path: '/mms/receipts',
    tags: ['MMS'],
    summary: 'Get all Delivery Receipts',
  }),
  putMmsReceiptsRead: oc.route({
    method: 'PUT',
    path: '/mms/receipts-read',
    tags: ['MMS'],
    summary: 'Mark Receipts As Read',
  }),
  getMmsReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/mms/receipts/{message_id}',
      tags: ['MMS'],
      summary: 'Get Delivery Receipt',
    })
    .input(type({ message_id: type('string') })),
  postMmsSend: oc
    .route({ method: 'POST', path: '/mms/send', tags: ['MMS'], summary: 'Send MMS' })
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'The number to send from. Either leave blank or use a ClickSend number only.',
        ),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        media_file: type('string').describe('Media file you want to send.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        subject: type('string').describe('Subject line. Maximum 20 characters.'),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
  putMmsMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/mms/{message_id}/cancel',
      tags: ['MMS'],
      summary: 'Cancel MMS',
    })
    .input(type({ message_id: type('string') })),
  getNumbers: oc.route({
    method: 'GET',
    path: '/numbers',
    tags: ['Numbers'],
    summary: 'Get all Dedicated Numbers',
  }),
  postNumbersBuyDedicatedNumber: oc
    .route({
      method: 'POST',
      path: '/numbers/buy/{dedicated_number}',
      tags: ['Numbers'],
      summary: 'Buy dedicated number',
    })
    .input(type({ dedicated_number: type('string') })),
  getNumbersSearchCountrySearch1SearchType2: oc
    .route({
      method: 'GET',
      path: '/numbers/search/{country}?{search}=1&{search_type}=2',
      tags: ['Numbers'],
      summary: 'Search Dedicated Numbers by Country',
    })
    .input(
      type({
        country: type('string'),
        search: type('string'),
        search_type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getPostDirectMailCampaigns: oc.route({
    method: 'GET',
    path: '/post/direct-mail/campaigns',
    tags: ['Post Direct Mail'],
    summary: 'List Direct Mail Campaigns',
    description: 'Get list of direct mail campaigns.',
  }),
  postPostDirectMailCampaignsPrice: oc
    .route({
      method: 'POST',
      path: '/post/direct-mail/campaigns/price',
      tags: ['Post Direct Mail'],
      summary: 'Calculate Direct Mail Campaign Price',
      description: 'Calculate direct mail campaign price.',
    })
    .input(
      type({
        'areas?': type('unknown[]').describe(
          'List of location where you want to send your campaign, and the quantity per location.',
        ),
        file_urls: type('unknown[]').describe(
          'Campaign file urls. You can submit max 2 file urls.',
        ),
        name: type('string').describe('Campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        size: type('string').describe('Campaign file size. It can be A5 or DL.'),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      }),
    ),
  postPostDirectMailCampaignsSend: oc
    .route({
      method: 'POST',
      path: '/post/direct-mail/campaigns/send',
      tags: ['Post Direct Mail'],
      summary: 'Create New Campaign',
      description: 'Create new direct mail campaign.',
    })
    .input(
      type({
        'areas?': type('unknown[]').describe(
          'List of location where you want to send your campaign, and the quantity per location.',
        ),
        file_urls: type('unknown[]').describe(
          'Campaign file urls. You can submit max 2 file urls.',
        ),
        name: type('string').describe('Campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        size: type('string').describe('Campaign file size. It can be A5 or DL.'),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      }),
    ),
  getPostDirectMailLocationsSearchCountryQQuery: oc
    .route({
      method: 'GET',
      path: '/post/direct-mail/locations/search/{country}/?q={query}',
      tags: ['Post Direct Mail'],
      summary: 'Search Locations',
    })
    .input(type({ country: type('string'), query: type('string') })),
  postPostLettersDetectAddress: oc
    .route({
      method: 'POST',
      path: '/post/letters/detect-address',
      tags: ['Post Address Detection'],
      summary: 'Detect Address',
      description:
        "The `detect-address` endpoint accepts either a letter in PDF format or an address string and attempts to convert it to a standard address format. Note that the PDF should be in standard address format, having the recipient's name and address listed at the top.\n\nThe endpoint accepts two types of data:\n1. A PDF file in `base64` encoding. In this case, submit the `base64`-encoded PDF file contents in the `content` field of the request body.\n2. An address string. In this case, submit the address in a string using the `address` field of the request body.",
    })
    .input(
      type(
        type({ content: type('string').describe('Your file contents encoded in `base64`.') }),
      ).or(type({ address: type('string').describe('Your file contents encoded in `base64`.') })),
    ),
  getPostLettersHistory: oc.route({
    method: 'GET',
    path: '/post/letters/history',
    tags: ['Post Letter'],
    summary: 'Get Post Letter History',
  }),
  getPostLettersHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/post/letters/history/export?filename={filename}',
      tags: ['Post Letter'],
      summary: 'Export Post Letter History',
    })
    .input(type({ filename: type('string') })),
  postPostLettersPrice: oc
    .route({
      method: 'POST',
      path: '/post/letters/price',
      tags: ['Post Letter'],
      summary: 'Calculate Price',
    })
    .input(
      type({
        'colour?': type('number').describe('Is it in colored?'),
        'duplex?': type('number').describe('Is it in duplex?'),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'priority_post?': type('number').describe(
          'Is it priority? 0 = Not Priority, 1 = Priority.',
        ),
        'recipients?': type('unknown[]').describe('Your recipients.'),
        'template_used?': type('number').describe(
          'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        ),
      }),
    ),
  postPostLettersSend: oc
    .route({
      method: 'POST',
      path: '/post/letters/send',
      tags: ['Post Letter'],
      summary: 'Send Post Letter',
      description:
        "**Supported File Types**\nWe support `pdf`, `docx` and `doc` files. Contact us to add support for any other file type. If you're using `docx` or `doc` files, you'll need to convert the file first using our uploads endpoint with the querystring parameter `convert=post` e.g. `POST /uploads?convert=post`. This will return a URL to the converted pdf file that can be used in the `/post/letters/send` endpoint.\n\n**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a `pdf` document. For example, you might generate the `pdf` on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/letters/send` endpoint.",
    })
    .input(
      type({
        'colour?': type('number').describe('Is it in colour? 0 = Black and White, 1 = Colour.'),
        'duplex?': type('number').describe('Is it in duplex? 0 = Simplex, 1 = Duplex.'),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'priority_post?': type('number').describe(
          'Is it priority? 0 = Not Priority, 1 = Priority.',
        ),
        'recipients?': type('unknown[]').describe('Your recipients.'),
        'template_used?': type('number').describe(
          'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        ),
      }),
    ),
  getPostPostcardsExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/post/postcards/export?filename={filename}',
      tags: ['Postcards'],
      summary: 'Export Postcard History',
    })
    .input(type({ filename: type('string') })),
  getPostPostcardsHistory: oc.route({
    method: 'GET',
    path: '/post/postcards/history',
    tags: ['Postcards'],
    summary: 'Get Postcard History',
  }),
  postPostPostcardsPrice: oc
    .route({
      method: 'POST',
      path: '/post/postcards/price',
      tags: ['Postcards'],
      summary: 'Calculate Pricing',
      description:
        'For `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs',
    })
    .input(
      type({
        file_urls: type('unknown[]').describe(
          'Postcard file urls. You can submit max 2 file urls.',
        ),
        recipients: type('unknown[]').describe('Your recipients.'),
      }),
    ),
  postPostPostcardsSend: oc
    .route({
      method: 'POST',
      path: '/post/postcards/send',
      tags: ['Postcards'],
      summary: 'Send Postcard',
      description:
        "**Supported File Types**\nWe support PDF, docx and doc. Contact us to add support for any other file type. If you're using docx or doc files, you'll need to convert the file first using our uploads endpoint with the querystring parameter ?convert=post. e.g. POST /uploads?convert=post. This will return a URL to the converted pdf file that can be used in the /post/postcards/send endpoint.\n\n**Postcard File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\nFor `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/postcards/send` endpoint.",
    })
    .input(
      type({
        file_urls: type('unknown[]').describe(
          'Postcard file urls. You can submit max 2 file urls.',
        ),
        recipients: type('unknown[]').describe('Your recipients.'),
      }),
    ),
  getPostReturnAddresses: oc.route({
    method: 'GET',
    path: '/post/return-addresses',
    tags: ['Post Letter'],
    summary: 'Get List of Post Return Addresses',
  }),
  postPostReturnAddresses: oc
    .route({
      method: 'POST',
      path: '/post/return-addresses',
      tags: ['Post Letter'],
      summary: 'Create a Post Return Address',
    })
    .input(
      type({
        address_city: type('string').describe('Your address city.'),
        address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
        address_line_1: type('string').describe('Your address line 1.'),
        'address_line_2?': type('string').describe('Your address line 2.'),
        address_name: type('string').describe('Your address name.'),
        address_postal_code: type('number').describe('Your address postal code.'),
        address_state: type('string').describe('Your address state.'),
      }),
    ),
  getPostReturnAddressesReturnAddressId: oc
    .route({
      method: 'GET',
      path: '/post/return-addresses/{return_address_id}',
      tags: ['Post Letter'],
      summary: 'Get Post Return Address',
    })
    .input(
      type({
        return_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putPostReturnAddressesReturnAddressId: oc
    .route({
      method: 'PUT',
      path: '/post/return-addresses/{return_address_id}',
      tags: ['Post Letter'],
      summary: 'Update Post Return Address',
    })
    .input(
      type({
        return_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        address_city: type('string').describe('Your address city.'),
        address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
        address_line_1: type('string').describe('Your address line 1.'),
        'address_line_2?': type('string').describe('Your address line 2.'),
        address_name: type('string').describe('Your address name.'),
        address_postal_code: type('number').describe('Your address postal code.'),
        address_state: type('string').describe('Your address state.'),
      }),
    ),
  deletePostReturnAddressesReturnAddressId: oc
    .route({
      method: 'DELETE',
      path: '/post/return-addresses/{return_address_id}',
      tags: ['Post Letter'],
      summary: 'Delete Post Return Address',
    })
    .input(
      type({
        return_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getPricingCountryCurrencyCurrency: oc
    .route({
      method: 'GET',
      path: '/pricing/{country}?currency={currency}',
      tags: ['Pricing'],
      summary: 'Get Country Pricing',
    })
    .input(type({ country: type('string'), currency: type('string') })),
  getRechargeCreditCard: oc.route({
    method: 'GET',
    path: '/recharge/credit-card',
    tags: ['Account Recharge'],
    summary: 'Get Credit Card info',
  }),
  putRechargeCreditCard: oc
    .route({
      method: 'PUT',
      path: '/recharge/credit-card',
      tags: ['Account Recharge'],
      summary: 'Update Credit Card info',
    })
    .input(
      type({
        bank_name: type('string').describe("Your bank's name that issued the credit card."),
        cvc: type('number').describe('Your CVC digits.'),
        expiry_month: type('number').describe('Your credit card expiry month.'),
        'expiry_year?': type('number').describe('Your credit card expiry year.'),
        name: type('string').describe('Your name.'),
        'number?': type('number').describe('Your credit card no.'),
      }),
    ),
  getRechargePackagesCountryCountry: oc
    .route({
      method: 'GET',
      path: '/recharge/packages?country={country}',
      tags: ['Account Recharge'],
      summary: 'List of Packages',
    })
    .input(type({ country: type('string') })),
  putRechargePurchasePackageId: oc
    .route({
      method: 'PUT',
      path: '/recharge/purchase/{package_id}',
      tags: ['Account Recharge'],
      summary: 'Purchase a Package',
    })
    .input(
      type({
        package_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getRechargeTransactions: oc.route({
    method: 'GET',
    path: '/recharge/transactions',
    tags: ['Account Recharge'],
    summary: 'Get Transactions',
  }),
  getRechargeTransactionsTransactionId: oc
    .route({
      method: 'GET',
      path: '/recharge/transactions/{transaction_id}',
      tags: ['Account Recharge'],
      summary: 'Get a specific transaction',
    })
    .input(type({ transaction_id: type('string') })),
  getReferralAccounts: oc.route({
    method: 'GET',
    path: '/referral/accounts',
    tags: ['Referral Accounts'],
    summary: 'Get List of Referral Accounts',
  }),
  getReseller: oc.route({
    method: 'GET',
    path: '/reseller',
    tags: ['Reseller'],
    summary: 'Get Reseller Setting',
    description: 'Get reseller setting.',
  }),
  putReseller: oc
    .route({
      method: 'PUT',
      path: '/reseller',
      tags: ['Reseller'],
      summary: 'Update Reseller Setting',
      description: 'Update a specific reseller setting.',
    })
    .input(
      type({
        allow_public_signups: type('number').describe('Allow public signups.'),
        colour_navigation: type('string').describe('Colour navigation.'),
        company_name: type('string').describe('Company name.'),
        default_margin: type('number').describe('Default margin.'),
        default_margin_numbers: type('number').describe('Default margin numbers.'),
        logo_url_dark: type('string').describe('Logo URL (dark)'),
        logo_url_light: type('string').describe('Logo URL (light)'),
        subdomain: type('string').describe('Subdomain.'),
        trial_balance: type('number').describe('Trial balance.'),
      }),
    ),
  getResellerAccounts: oc.route({
    method: 'GET',
    path: '/reseller/accounts',
    tags: ['Reseller Accounts'],
    summary: 'List of Reseller Accounts',
    description: 'Get list of Reseller Accounts',
  }),
  postResellerAccounts: oc
    .route({
      method: 'POST',
      path: '/reseller/accounts',
      tags: ['Reseller Accounts'],
      summary: 'Create Reseller Account',
    })
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    ),
  postResellerAccountsPublic: oc
    .route({
      method: 'POST',
      path: '/reseller/accounts-public',
      tags: ['Reseller Accounts'],
      summary: 'Create Reseller Account - Public',
    })
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        reseller_user_id: type('number').describe('Reseller User ID.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    ),
  getResellerAccountsClientUserId: oc
    .route({
      method: 'GET',
      path: '/reseller/accounts/{client_user_id}',
      tags: ['Reseller Accounts'],
      summary: 'Get Reseller Account',
      description: 'Get a specific reseller account.',
    })
    .input(
      type({
        client_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putResellerAccountsClientUserId: oc
    .route({
      method: 'PUT',
      path: '/reseller/accounts/{client_user_id}',
      tags: ['Reseller Accounts'],
      summary: 'Update Reseller Account',
    })
    .input(
      type({
        client_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    ),
  putResellerTransferCredit: oc
    .route({
      method: 'PUT',
      path: '/reseller/transfer-credit',
      tags: ['Reseller Accounts'],
      summary: 'Transfer Credit',
    })
    .input(
      type({
        balance: type('number').describe('Your amount.'),
        client_user_id: type('string').describe('Your client user id.'),
        currency: type('string').describe('Your currency.'),
      }),
    ),
  getResellerSubdomain: oc
    .route({
      method: 'GET',
      path: '/reseller/{subdomain}',
      tags: ['Reseller'],
      summary: 'Reseller By Subdomain',
      description: 'Get reseller setting by subdomin.',
    })
    .input(type({ subdomain: type('string') })),
  getSdkDownloadType: oc
    .route({ method: 'GET', path: '/sdk-download/{type}', tags: ['SDK'], summary: 'SDK Download' })
    .input(type({ type: type('string') })),
  getSearchContactsListsQQ: oc
    .route({
      method: 'GET',
      path: '/search/contacts-lists?q={q}',
      tags: ['Search'],
      summary: 'Search Contacts-Lists',
    })
    .input(type({ q: type('string') })),
  getSmsCampaigns: oc.route({
    method: 'GET',
    path: '/sms-campaigns',
    tags: ['SMS Campaigns'],
    summary: 'Get list of SMS Campaigns',
  }),
  postSmsCampaignsPrice: oc
    .route({
      method: 'POST',
      path: '/sms-campaigns/price',
      tags: ['SMS Campaigns'],
      summary: 'Calculate Price for SMS Campaign',
    })
    .input(
      type({
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
      }),
    ),
  postSmsCampaignsSend: oc
    .route({
      method: 'POST',
      path: '/sms-campaigns/send',
      tags: ['SMS Campaigns'],
      summary: 'Use Short URL',
      description:
        'This is functionally identical to the **POST /sms-campaigns/send** endpoint, other than adding the `smsg.us/xxxxx` string to the message body additional `url_to_shorten` parameter.',
    })
    .input(
      type({
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        url_to_shorten: type('string').describe(
          'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
        ),
      }),
    ),
  getSmsCampaignsCampaignIdLinkExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/sms-campaigns/{campaign_id}/link-export?filename={filename}',
      tags: ['SMS Campaigns'],
      summary: 'Link Tracking Export',
      description: 'Compile all link tracking for the specified campaign into a CSV for download.',
    })
    .input(
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        filename: type('string'),
      }),
    ),
  getSmsCampaignsCampaignIdLinkStatistics: oc
    .route({
      method: 'GET',
      path: '/sms-campaigns/{campaign_id}/link-statistics',
      tags: ['SMS Campaigns'],
      summary: 'Link Statistics',
      description:
        "Get the breakdown of statistics for your campaign. Note that the returned values vary depending on your specific customers' interaction, so it's not safe to assume a value will always be specified.",
    })
    .input(
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getSmsCampaignsCampaignIdLinkTracking: oc
    .route({
      method: 'GET',
      path: '/sms-campaigns/{campaign_id}/link-tracking',
      tags: ['SMS Campaigns'],
      summary: 'Link Tracking',
      description:
        "This endpoint gives you a paginated overview of all the links in a particular campaign, and who has and hasn't visited them.",
    })
    .input(
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getSmsCampaignsSmsCampaignId: oc
    .route({
      method: 'GET',
      path: '/sms-campaigns/{sms_campaign_id}',
      tags: ['SMS Campaigns'],
      summary: 'Get SMS Campaign',
    })
    .input(
      type({
        sms_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putSmsCampaignsSmsCampaignId: oc
    .route({
      method: 'PUT',
      path: '/sms-campaigns/{sms_campaign_id}',
      tags: ['SMS Campaigns'],
      summary: 'Update an SMS Campaign',
    })
    .input(
      type({
        sms_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
      }),
    ),
  putSmsCampaignsSmsCampaignIdCancel: oc
    .route({
      method: 'PUT',
      path: '/sms-campaigns/{sms_campaign_id}/cancel',
      tags: ['SMS Campaigns'],
      summary: 'Cancel an SMS Campaign',
    })
    .input(
      type({
        sms_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putSmsCancelAll: oc.route({
    method: 'PUT',
    path: '/sms/cancel-all',
    tags: ['SMS'],
    summary: 'Cancel all Scheduled Messages',
  }),
  getSmsEmailSms: oc.route({
    method: 'GET',
    path: '/sms/email-sms',
    tags: ['Email-to-SMS Allowed Address'],
    summary: 'List of Email-to-SMS Allowed Address',
    description: 'Get list of allowed email addresses.',
  }),
  postSmsEmailSms: oc
    .route({
      method: 'POST',
      path: '/sms/email-sms',
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Create Email to SMS Allowed Address',
      description: 'Create an allowed email address.',
    })
    .input(
      type({
        email_address: type('string').describe('Your email address.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
      }),
    ),
  getSmsEmailSmsStrippedStrings: oc.route({
    method: 'GET',
    path: '/sms/email-sms-stripped-strings',
    tags: ['Email-to-SMS Stripped Strings'],
    summary: 'List Stripped Strings',
  }),
  postSmsEmailSmsStrippedStrings: oc
    .route({
      method: 'POST',
      path: '/sms/email-sms-stripped-strings',
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Create Stripped String',
    })
    .input(
      type({
        strip_string: type('string').describe(
          'The string that you want to strip from the body of email.',
        ),
      }),
    ),
  getSmsEmailSmsStrippedStringsRuleId: oc
    .route({
      method: 'GET',
      path: '/sms/email-sms-stripped-strings/{rule_id}',
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Find Specific Stripped String',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putSmsEmailSmsStrippedStringsRuleId: oc
    .route({
      method: 'PUT',
      path: '/sms/email-sms-stripped-strings/{rule_id}',
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Update Stripped String',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strip_string?': type('string').describe(
          'The string that you want to strip from the body of email.',
        ),
      }),
    ),
  deleteSmsEmailSmsStrippedStringsRuleId: oc
    .route({
      method: 'DELETE',
      path: '/sms/email-sms-stripped-strings/{rule_id}',
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Delete Stripped String',
    })
    .input(
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getSmsEmailSmsEmailAddressId: oc
    .route({
      method: 'GET',
      path: '/sms/email-sms/{email_address_id}',
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Get specific Email-to-SMS Allowed Address',
      description: 'Get a specific allowed email address.',
    })
    .input(
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putSmsEmailSmsEmailAddressId: oc
    .route({
      method: 'PUT',
      path: '/sms/email-sms/{email_address_id}',
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Update Email-to-SMS Allowed Address',
      description: 'Update a specific allowed email address.',
    })
    .input(
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        email_address: type('string').describe('Your email address.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
      }),
    ),
  deleteSmsEmailSmsEmailAddressId: oc
    .route({
      method: 'DELETE',
      path: '/sms/email-sms/{email_address_id}',
      tags: ['Email-to-SMS Allowed Address'],
      summary: 'Delete Email-to-SMS Allowed Address',
      description: 'Delete a specific allowed email address.',
    })
    .input(
      type({
        email_address_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getSmsHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/sms/history/export?filename={filename}',
      tags: ['SMS'],
      summary: 'Export SMS History',
    })
    .input(type({ filename: type('string') })),
  getSmsHistoryDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/sms/history?date_from={date_from}&date_to={date_to}',
      tags: ['SMS'],
      summary: 'Get all History',
      description:
        "**SMS Delivery Status**\n\n**Status (status field)**\n\n| Status | Description |\n|---|---|---|\n| `Completed` | Added to delivery queue. Waiting to be sent to the network.|\n| `Sent` | Message sent to the network.|\n| `Cancelled` | Message cancelled.|\n| `Scheduled` | Message scheduled.|\n| `WaitApproval` | Waiting approval by our team. This is temporary and will change to 'Sent' once approved. This only happens for a few messages that are flagged for approval by our automated spam-detection system.|\n\n**Status Codes (status_code field)**\n\n| Code | Text | Description |\n|---|---|---|\n| `200` | Sent by network| Temporary success|\n| `201` | Received on handset| Permanent success|\n| `300` | Delivery failure| Permanent failure|\n| `301` | Delivery failure| Permanent failure|\n| `302` | Delivery failure| Temporary failure - supplier routing issue|",
    })
    .input(type({ date_from: type('string'), date_to: type('string') })),
  getSmsInbound: oc.route({
    method: 'GET',
    path: '/sms/inbound',
    tags: ['SMS'],
    summary: 'Get all Inbound SMS - Pull',
  }),
  postSmsInbound: oc
    .route({
      method: 'POST',
      path: '/sms/inbound',
      tags: ['SMS'],
      summary: 'Add a Test Inbound SMS',
    })
    .input(
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    ),
  putSmsInboundRead: oc
    .route({
      method: 'PUT',
      path: '/sms/inbound-read',
      tags: ['SMS'],
      summary: 'Mark all Inbound SMS as read',
    })
    .input(
      type({
        date_before: type('number').describe(
          'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
        ),
      }),
    ),
  putSmsInboundReadMessageId: oc
    .route({
      method: 'PUT',
      path: '/sms/inbound-read/{message_id}',
      tags: ['SMS'],
      summary: 'Mark a specific Inbound SMS as read',
    })
    .input(type({ message_id: type('string') })),
  getSmsInboundOutboundMessageId: oc
    .route({
      method: 'GET',
      path: '/sms/inbound/{outbound_message_id}',
      tags: ['SMS'],
      summary: 'Get Specific Inbound - Pull',
    })
    .input(type({ outbound_message_id: type('string') })),
  postSmsPrice: oc
    .route({ method: 'POST', path: '/sms/price', tags: ['SMS'], summary: 'Calculate Price' })
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
  getSmsReceipts: oc.route({
    method: 'GET',
    path: '/sms/receipts',
    tags: ['SMS'],
    summary: 'Get all Delivery Receipts',
  }),
  postSmsReceipts: oc
    .route({
      method: 'POST',
      path: '/sms/receipts',
      tags: ['SMS'],
      summary: 'Add a Test Delivery Receipt',
    })
    .input(
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    ),
  putSmsReceiptsRead: oc
    .route({
      method: 'PUT',
      path: '/sms/receipts-read',
      tags: ['SMS'],
      summary: 'Mark Delivery Receipts as read',
    })
    .input(
      type({
        'date_before?': type('number').describe(
          'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        ),
      }),
    ),
  getSmsReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/sms/receipts/{message_id}',
      tags: ['SMS'],
      summary: 'Get a Specific Delivery Receipt',
    })
    .input(type({ message_id: type('string') })),
  postSmsSend: oc
    .route({
      method: 'POST',
      path: '/sms/send',
      tags: ['SMS'],
      summary: 'Send an SMS',
      description: 'You can post **up to 1000 messages** with each API call.',
    })
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
  getSmsTemplates: oc.route({
    method: 'GET',
    path: '/sms/templates',
    tags: ['SMS Templates'],
    summary: 'List of Templates',
    description: 'Get list of templates.',
  }),
  postSmsTemplates: oc
    .route({
      method: 'POST',
      path: '/sms/templates',
      tags: ['SMS Templates'],
      summary: 'Create a Template',
      description: 'Create new template.',
    })
    .input(
      type({
        body: type('string').describe('Your template body.'),
        template_name: type('string').describe('Your template name.'),
      }),
    ),
  putSmsTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/sms/templates/{template_id}',
      tags: ['SMS Templates'],
      summary: 'Update a Template',
    })
    .input(
      type({
        template_id: type('string'),
        body: type('string').describe('Your template body.'),
        template_name: type('string').describe('Your template name.'),
      }),
    ),
  deleteSmsTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/sms/templates/{template_id}',
      tags: ['SMS Templates'],
      summary: 'Delete a Template',
    })
    .input(type({ template_id: type('string') })),
  putSmsMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/sms/{message_id}/cancel',
      tags: ['SMS'],
      summary: 'Cancel a Scheduled Message',
    })
    .input(type({ message_id: type('string') })),
  getStatisticsSms: oc.route({
    method: 'GET',
    path: '/statistics/sms',
    tags: ['Statistics'],
    summary: 'Get SMS Statistics',
  }),
  getStatisticsVoice: oc.route({
    method: 'GET',
    path: '/statistics/voice',
    tags: ['Statistics'],
    summary: 'Get Voice Statistics',
  }),
  getSubaccounts: oc.route({
    method: 'GET',
    path: '/subaccounts',
    tags: ['Subaccounts'],
    summary: 'Get all Subaccounts',
  }),
  postSubaccounts: oc
    .route({
      method: 'POST',
      path: '/subaccounts',
      tags: ['Subaccounts'],
      summary: 'Create a new subaccount',
    })
    .input(
      type({
        'access_billing?': type('number').describe(
          'Your access billing flag value, must be 1 or 0.',
        ),
        'access_contacts?': type('number').describe(
          'Your access contacts flag value, must be 1 or 0.',
        ),
        'access_reporting?': type('number').describe(
          'Your access reporting flag value, must be 1 or 0.',
        ),
        'access_settings?': type('number').describe(
          'Your access settings flag value, must be 1 or 0.',
        ),
        'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
        api_username: type('string').describe('Your new api username.'),
        email: type('string').describe('Your new email.'),
        first_name: type('string').describe('Your firstname.'),
        last_name: type('string').describe('Your lastname.'),
        password: type('string').describe('Your new password.'),
        phone_number: type('string').describe('Your phone number in E.164 format.'),
        'share_campaigns?': type('number').describe(
          'Your share campaigns flag value, must be 1 or 0.',
        ),
      }),
    ),
  getSubaccountsSubaccountId: oc
    .route({
      method: 'GET',
      path: '/subaccounts/{subaccount_id}',
      tags: ['Subaccounts'],
      summary: 'Get a specific subaccount',
    })
    .input(type({ subaccount_id: type('string') })),
  putSubaccountsSubaccountId: oc
    .route({
      method: 'PUT',
      path: '/subaccounts/{subaccount_id}',
      tags: ['Subaccounts'],
      summary: 'Update a specific subaccount',
    })
    .input(
      type({
        subaccount_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'access_billing?': type('number').describe(
          'Your access billing flag value, must be 1 or 0.',
        ),
        'access_contacts?': type('number').describe(
          'Your access contacts flag value, must be 1 or 0.',
        ),
        'access_reporting?': type('number').describe(
          'Your access reporting flag value, must be 1 or 0.',
        ),
        'access_settings?': type('number').describe(
          'Your access settings flag value, must be 1 or 0.',
        ),
        'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
        'email?': type('string').describe('Your new email.'),
        'first_name?': type('string').describe('Your firstname.'),
        'last_name?': type('string').describe('Your lastname.'),
        'password?': type('string').describe('Your new password.'),
        'phone_number?': type('string').describe('Your phone number in E.164 format.'),
        'share_campaigns?': type('number').describe(
          'Your share campaigns flag value, must be 1 or 0.',
        ),
      }),
    ),
  deleteSubaccountsSubaccountId: oc
    .route({
      method: 'DELETE',
      path: '/subaccounts/{subaccount_id}',
      tags: ['Subaccounts'],
      summary: 'Delete a specific subaccount',
    })
    .input(
      type({
        subaccount_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putSubaccountsSubaccountIdRegenApiKey: oc
    .route({
      method: 'PUT',
      path: '/subaccounts/{subaccount_id}/regen-api-key',
      tags: ['Subaccounts'],
      summary: 'Regenerate API Key',
    })
    .input(
      type({
        subaccount_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getTimezones: oc.route({
    method: 'GET',
    path: '/timezones',
    tags: ['Timezones'],
    summary: 'Get Timezones',
    description: 'Get supported list of timezones.',
  }),
  postUploadsConvertConvert: oc
    .route({
      method: 'POST',
      path: '/uploads?convert={convert}',
      tags: ['Uploads'],
      summary: 'Upload a file',
    })
    .input(
      type(
        type({
          content: type('string').describe('Your file contents encoded in `base64`.'),
          convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
        }),
      ).or(
        type({
          convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
          file: type('string').describe('Your file.'),
        }),
      ),
    ),
  putVoiceCancelAll: oc.route({
    method: 'PUT',
    path: '/voice/cancel-all',
    tags: ['Voice'],
    summary: 'Cancel all Voice Calls',
  }),
  getVoiceHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/voice/history/export?filename={filename}',
      tags: ['Voice'],
      summary: 'Export Voice History',
    })
    .input(type({ filename: type('string') })),
  getVoiceHistoryDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/voice/history?date_from={date_from}&date_to={date_to}',
      tags: ['Voice'],
      summary: 'Get Voice History',
    })
    .input(type({ date_from: type('string'), date_to: type('string') })),
  getVoiceLang: oc.route({
    method: 'GET',
    path: '/voice/lang',
    tags: ['Voice'],
    summary: 'Voice Languages',
  }),
  postVoicePrice: oc
    .route({ method: 'POST', path: '/voice/price', tags: ['Voice'], summary: 'Calculate Price' })
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('The country of the recipient.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'lang?': type('string').describe(
          'au (string, required) - See section on available languages.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        'require_input?': type('number').describe(
          'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
        voice: type('string').describe("Either 'female' or 'male'."),
      }),
    ),
  getVoiceReceipts: oc.route({
    method: 'GET',
    path: '/voice/receipts',
    tags: ['Voice'],
    summary: 'Get Voice receipts',
  }),
  postVoiceReceipts: oc
    .route({
      method: 'POST',
      path: '/voice/receipts',
      tags: ['Voice'],
      summary: 'Add a Test Delivery Receipt',
    })
    .input(
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    ),
  putVoiceReceiptsReadDateBeforeDateBefore: oc
    .route({
      method: 'PUT',
      path: '/voice/receipts-read?date_before={date_before}',
      tags: ['Voice'],
      summary: 'Marked Voice Receipts as Read',
    })
    .input(
      type({
        date_before: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVoiceReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/voice/receipts/{message_id}',
      tags: ['Voice'],
      summary: 'Get Specific Voice Receipt',
    })
    .input(type({ message_id: type('string') })),
  postVoiceSend: oc
    .route({
      method: 'POST',
      path: '/voice/send',
      tags: ['Voice'],
      summary: 'Send a Voice Call',
      description:
        'You can post **up to 1000 messages** with each API call.\n\nWe support some SSML tags allowing custom breaks or pauses to be entered, and the readout rate to be altered. [More info](https://help.clicksend.com/voice/how-to-adjust-tts-voice-calls).',
    })
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('The country of the recipient.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'lang?': type('string').describe(
          'au (string, required) - See section on available languages.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
        ),
        'machine_detection?': type('number').describe(
          'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
        ),
        'require_input?': type('number').describe(
          'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
        voice: type('string').describe("Either 'female' or 'male'."),
      }),
    ),
  putVoiceMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/voice/{message_id}/cancel',
      tags: ['Voice'],
      summary: 'Cancel a Specific Voice Call',
    })
    .input(type({ message_id: type('string') })),
}
