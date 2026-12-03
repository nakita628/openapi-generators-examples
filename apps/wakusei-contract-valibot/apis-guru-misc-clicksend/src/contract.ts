import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Your country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe1@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1001',
              username: 'johndoe1',
            },
          ],
        }),
      ),
    ),
  putAccount: oc
    .route({ method: 'PUT', path: '/account', tags: ['Account'], summary: 'Update Account' })
    .input(
      v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Your country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          private_uploads: v.optional(
            v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
          ),
          setting_sms_hide_business_name: v.optional(
            v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
          ),
          setting_sms_hide_your_number: v.optional(
            v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
          ),
          timezone: v.pipe(v.string(), v.description('Timezone.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'AU',
              password: 'pass',
              private_uploads: 1,
              setting_sms_hide_business_name: 1,
              setting_sms_hide_your_number: 0,
              timezone: 'Australia/Melbourne',
              user_email: 'johndoe@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe',
            },
          ],
        }),
      ),
    ),
  putAccountVerifySend: oc
    .route({
      method: 'PUT',
      path: '/account-verify/send',
      tags: ['Account'],
      summary: 'Send account activation token',
    })
    .input(
      v.pipe(
        v.partial(v.object({ country: v.string(), type: v.string(), user_phone: v.string() })),
        v.metadata({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
      ),
    ),
  putAccountVerifyVerifyActivationToken: oc
    .route({
      method: 'PUT',
      path: '/account-verify/verify/{activation_token}',
      tags: ['Account'],
      summary: 'Verify new account',
    })
    .input(v.object({ activation_token: v.string() })),
  getAccountUsageYearMonthType: oc
    .route({
      method: 'GET',
      path: '/account/usage/{year}/{month}/{type}',
      tags: ['Account'],
      summary: 'Account Usage',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        month: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        type: v.string(),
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
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
          examples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
  getAutomationsEmailReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/email/receipt/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
    })
    .input(
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.optional(v.pipe(v.string(), v.description('Action.'))),
        action_address: v.optional(v.pipe(v.string(), v.description('Action Address.'))),
        enabled: v.optional(v.pipe(v.number(), v.description('Enabled.'))),
        match_type: v.optional(v.pipe(v.number(), v.description('Match Type. 0=All reports.'))),
        rule_name: v.optional(v.pipe(v.string(), v.description('Rule Name.'))),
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
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action')),
          action_address: v.pipe(v.string(), v.description('Action Address')),
          dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
          enabled: v.pipe(v.number(), v.description('Enable')),
          rule_name: v.pipe(v.string(), v.description('Rule Name')),
        }),
        v.metadata({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
      ),
    ),
  getAutomationsFaxInboundInboundRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/fax/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      v.object({
        inbound_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        inbound_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.pipe(v.string(), v.description('Action')),
        action_address: v.pipe(v.string(), v.description('Action Address')),
        dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
        enabled: v.pipe(v.number(), v.description('Enable')),
        rule_name: v.pipe(v.string(), v.description('Rule Name')),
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
      v.object({
        inbound_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 2,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
  getAutomationsFaxReceiptsRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/fax/receipts/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
    })
    .input(
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.optional(v.pipe(v.string(), v.description('Action.'))),
        action_address: v.optional(v.pipe(v.string(), v.description('Action Address.'))),
        enabled: v.optional(v.pipe(v.number(), v.description('Enabled.'))),
        match_type: v.optional(v.pipe(v.number(), v.description('Match Type. 0=All reports.'))),
        rule_name: v.optional(v.pipe(v.string(), v.description('Rule Name.'))),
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
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          dedicated_number: v.pipe(v.number(), v.description('Dedicated Number.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          message_search_term: v.pipe(v.string(), v.description('Message Search Term.')),
          message_search_type: v.pipe(
            v.number(),
            v.description(
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
            ),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              message_search_term: 'My Search Term',
              message_search_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
  getAutomationsSmsInboundInboundRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/sms/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      v.object({
        inbound_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        inbound_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.pipe(v.string(), v.description('Action.')),
        action_address: v.pipe(v.string(), v.description('Action Address.')),
        dedicated_number: v.pipe(v.string(), v.description('Dedicated Number')),
        enabled: v.pipe(v.number(), v.description('Enabled.')),
        message_search_term: v.pipe(v.string(), v.description('Message Search Term.')),
        message_search_type: v.pipe(
          v.number(),
          v.description(
            'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          ),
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
      v.object({
        inbound_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(
            v.number(),
            v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
  getAutomationsSmsReceiptsReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/sms/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      v.object({
        receipt_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        receipt_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.pipe(v.string(), v.description('Action.')),
        action_address: v.pipe(v.string(), v.description('Action Address.')),
        enabled: v.pipe(v.number(), v.description('Enabled.')),
        match_type: v.pipe(
          v.number(),
          v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
        ),
        rule_name: v.pipe(v.string(), v.description('Rule Name.')),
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
      v.object({
        receipt_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(
            v.number(),
            v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    ),
  getAutomationsVoiceReceiptsReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/voice/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      v.object({
        receipt_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        receipt_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.pipe(v.string(), v.description('Action.')),
        action_address: v.pipe(v.string(), v.description('Action Address.')),
        enabled: v.pipe(v.number(), v.description('Enabled.')),
        match_type: v.pipe(
          v.number(),
          v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
        ),
        rule_name: v.pipe(v.string(), v.description('Rule Name.')),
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
      v.object({
        receipt_rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          client_comments: v.optional(v.pipe(v.string(), v.description("The user's comments."))),
          description: v.pipe(v.string(), v.description('The description of the message.')),
          email_address: v.pipe(v.string(), v.description("The user's email address.")),
          message_id: v.pipe(v.string(), v.description('The message id of the message.')),
          type: v.pipe(
            v.string(),
            v.description(
              'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              client_comments: 'test',
              description: 'This is a test',
              email_address: 'john_doe@user.com',
              message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
              type: 'SMS',
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
          from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
          list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
          name: v.pipe(v.string(), v.description('The name of the sender.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
          template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
        }),
        v.metadata({
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    ),
  postEmailCampaignsSend: oc
    .route({
      method: 'POST',
      path: '/email-campaigns/send',
      tags: ['Email Marketing'],
      summary: 'Create Email Campaign',
    })
    .input(
      v.pipe(
        v.object({
          from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
          from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
          list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
          name: v.pipe(v.string(), v.description('The name of the sender.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
          template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
        }),
        v.metadata({
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    ),
  getEmailCampaignsCampaignIdHistory: oc
    .route({
      method: 'GET',
      path: '/email-campaigns/{campaign_id}/history',
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Campaign History',
    })
    .input(
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        email_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        email_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        from_email_address_id: v.optional(
          v.pipe(v.number(), v.description('The allowed email address id.')),
        ),
        from_name: v.optional(
          v.pipe(v.string(), v.description('The name that will appear on the email.')),
        ),
        list_id: v.optional(v.pipe(v.number(), v.description('The list id you want to access.'))),
        name: v.optional(v.pipe(v.string(), v.description('The name of the sender.'))),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(v.string(), v.description('The subject of the email campaign.')),
        ),
        template_id: v.optional(
          v.pipe(v.number(), v.description('The template id you want to use.')),
        ),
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
      v.object({
        email_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        activation_token: v.string(),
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
      v.pipe(
        v.object({
          Body: v.optional(
            v.pipe(v.string(), v.description('{\n    "email_address" : "test222@user.com"\n}')),
          ),
          email_address: v.pipe(v.string(), v.description('Your email.')),
        }),
        v.metadata({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
      ),
    ),
  getEmailAddressesEmailAddressId: oc
    .route({
      method: 'GET',
      path: '/email/addresses/{email_address_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Allowed Email Address',
    })
    .input(
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
    .input(v.object({ filename: v.string() })),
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
    .input(v.object({ category_id: v.string() })),
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates: oc
    .route({
      method: 'GET',
      path: '/email/master-templates-categories/{category_id}/master-templates',
      tags: ['Email Marketing'],
      summary: 'Get All Templates For Category',
    })
    .input(v.object({ category_id: v.string() })),
  getEmailMasterTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/email/master-templates/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Master Template',
    })
    .input(v.object({ template_id: v.string() })),
  postEmailPrice: oc
    .route({
      method: 'POST',
      path: '/email/price',
      tags: ['Transactional Email'],
      summary: 'Email Price',
    })
    .input(
      v.pipe(
        v.object({
          attachments: v.pipe(
            v.array(v.any()),
            v.description('The attachments of the email. See sample request for more details.'),
          ),
          bcc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The bcc of the email. See sample request for more details.'),
            ),
          ),
          body: v.pipe(v.string(), v.description('The content of the email.')),
          cc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The cc of the email. See sample request for more details.'),
            ),
          ),
          'from.email_address_id': v.pipe(
            v.number(),
            v.description("The sender's email address id."),
          ),
          'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
          subject: v.pipe(v.string(), v.description('The subject of the email.')),
          to: v.pipe(
            v.array(v.any()),
            v.description('The recipients of the email. See sample request for more details.'),
          ),
        }),
        v.metadata({
          examples: [
            {
              attachments: [
                {
                  content: '<string>',
                  content_id: '<string>',
                  disposition: '<string>',
                  filename: '<string>',
                  type: '<string>',
                },
              ],
              bcc: [{ email: '<string>', name: '<string>' }],
              body: '<string>|required',
              cc: [{ email: '<string>', name: '<string>' }],
              from: { email_address_id: '<integer>|required', name: '<string>' },
              schedule: '<integer>',
              subject: '<string>|required',
              to: [{ email: '<string>|required', name: '<string>' }],
            },
          ],
        }),
      ),
    ),
  postEmailReceipts: oc
    .route({
      method: 'POST',
      path: '/email/receipts',
      tags: ['Transactional Email'],
      summary: 'Add a Test Delivery Receipt',
    })
    .input(
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
  postEmailSend: oc
    .route({
      method: 'POST',
      path: '/email/send',
      tags: ['Transactional Email'],
      summary: 'Email Send',
    })
    .input(
      v.pipe(
        v.object({
          attachments: v.optional(
            v.pipe(v.array(v.any()), v.description('The attachments of the email.')),
          ),
          bcc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The bcc of the email. Follows the same structure as `to`.'),
            ),
          ),
          body: v.pipe(v.string(), v.description('The content of the email.')),
          cc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The cc of the email. Follows the same structure as `to`.'),
            ),
          ),
          'from.email_address_id': v.pipe(
            v.number(),
            v.description("The sender's email address ID."),
          ),
          'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          to: v.pipe(v.array(v.any()), v.description('The recipients of the email.')),
        }),
        v.metadata({
          examples: [
            {
              attachments: [
                {
                  content: 'ZmlsZSBjb250ZW50cw==',
                  content_id: 'text',
                  disposition: 'attachment',
                  filename: 'text.txt',
                  type: 'text/plain',
                },
              ],
              bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
              body: 'Lorem ipsum',
              cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
              from: { email_address_id: 1, name: 'Joanne Doe' },
              subject: 'Test subject',
              to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          template_id_master: v.pipe(
            v.number(),
            v.description('The ID of the master template you want to base on.'),
          ),
          template_name: v.pipe(
            v.string(),
            v.description('The intended name for the new template.'),
          ),
        }),
        v.metadata({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
      ),
    ),
  postEmailTemplatesImagesTemplateId: oc
    .route({
      method: 'POST',
      path: '/email/templates-images/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Upload Image to Specific Template',
    })
    .input(
      v.object({
        template_id: v.string(),
        image: v.optional(v.pipe(v.string(), v.description('Uploads your selected image file.'))),
        url: v.optional(
          v.pipe(v.string(), v.description('Uploads the image from the supplied URL.')),
        ),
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
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        body: v.pipe(v.string(), v.description('Your template body.')),
        template_name: v.pipe(v.string(), v.description('The intended name for the new template.')),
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
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getFaxHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/fax/history/export?filename={filename}',
      tags: ['Fax'],
      summary: 'Export Fax History',
    })
    .input(v.object({ filename: v.string() })),
  getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy: oc
    .route({
      method: 'GET',
      path: '/fax/history?date_from={date_from}&date_to={date_to}&q={q}&order_by={order_by}',
      tags: ['Fax'],
      summary: 'Get Fax History',
      description: 'Get a list of Fax History.',
    })
    .input(
      v.object({
        date_from: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        date_to: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        q: v.string(),
        order_by: v.string(),
      }),
    ),
  postFaxPrice: oc
    .route({ method: 'POST', path: '/fax/price', tags: ['Fax'], summary: 'Calculate Price' })
    .input(
      v.pipe(
        v.object({
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          from: v.optional(
            v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description('An email address where the reply should be emailed to.'),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
                },
              ],
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
  putFaxReceiptsRead: oc
    .route({
      method: 'PUT',
      path: '/fax/receipts-read',
      tags: ['Fax'],
      summary: 'Mark Fax Delivery Receipts as read',
    })
    .input(
      v.pipe(
        v.partial(
          v.object({
            date_before: v.pipe(
              v.number(),
              v.description(
                'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ date_before: 1441958441 }] }),
      ),
    ),
  getFaxReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/fax/receipts/{message_id}',
      tags: ['Fax'],
      summary: 'Get a Specific Fax Delivery Receipt',
    })
    .input(v.object({ message_id: v.string() })),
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
      v.pipe(
        v.object({
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          from: v.optional(
            v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description('An email address where the reply should be emailed to.'),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
                },
              ],
            },
          ],
        }),
      ),
    ),
  putForgotPassword: oc
    .route({
      method: 'PUT',
      path: '/forgot-password',
      tags: ['Forgot Account'],
      summary: 'Forgot Password',
    })
    .input(
      v.pipe(
        v.object({ username: v.pipe(v.string(), v.description('Your username.')) }),
        v.metadata({ examples: [{ username: '0F6pKiiuca' }] }),
      ),
    ),
  putForgotPasswordVerify: oc
    .route({
      method: 'PUT',
      path: '/forgot-password/verify',
      tags: ['Forgot Account'],
      summary: 'Verify Forgot Password',
    })
    .input(
      v.pipe(
        v.object({
          activation_token: v.pipe(v.string(), v.description('Your email activation token.')),
          password: v.pipe(v.string(), v.description('Your new password.')),
          subaccount_id: v.pipe(v.number(), v.description('Your subaccount id.')),
        }),
        v.metadata({
          examples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
      ),
    ),
  putForgotUsername: oc
    .route({
      method: 'PUT',
      path: '/forgot-username',
      tags: ['Forgot Account'],
      summary: 'Forgot Username',
    })
    .input(
      v.pipe(
        v.partial(
          v.object({
            country: v.pipe(
              v.string(),
              v.description(
                'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
              ),
            ),
            email: v.pipe(
              v.string(),
              v.description('Your email. This is required if phone_number is not present.'),
            ),
            phone_number: v.pipe(
              v.number(),
              v.description('Your phone number. This is required if email is not present.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
      ),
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
    .input(
      v.pipe(
        v.object({ list_name: v.pipe(v.string(), v.description('Your contact list name.')) }),
        v.metadata({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
      ),
    ),
  putListsFromListIdContactsContactIdToListId: oc
    .route({
      method: 'PUT',
      path: '/lists/{from_list_id}/contacts/{contact_id}/{to_list_id}',
      tags: ['Contacts'],
      summary: 'Transfer a Contact',
      description: 'Transfers a specific contact to another list.',
    })
    .input(
      v.object({
        from_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        to_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        list_name: v.optional(v.pipe(v.string(), v.description('Your new contact list name.'))),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        address_city: v.optional(v.pipe(v.string(), v.description('Contact city.'))),
        address_country: v.optional(
          v.pipe(v.string(), v.description('Contact two-letter country code defined in ISO 3166.')),
        ),
        address_line_1: v.optional(v.pipe(v.string(), v.description('Contact address line 1.'))),
        address_line_2: v.optional(v.pipe(v.string(), v.description('Contact address line 2.'))),
        address_postal_code: v.optional(v.pipe(v.string(), v.description('Contact postal code.'))),
        address_state: v.optional(v.pipe(v.string(), v.description('Contact state.'))),
        custom_1: v.optional(v.pipe(v.string(), v.description('Contact custom 1 text.'))),
        custom_2: v.optional(v.pipe(v.string(), v.description('Contact custom 2 text.'))),
        custom_3: v.optional(v.pipe(v.string(), v.description('Contact custom 3 text.'))),
        custom_4: v.optional(v.pipe(v.string(), v.description('Contact custom 4 text.'))),
        email: v.optional(v.pipe(v.string(), v.description('Contact email.'))),
        fax_number: v.optional(v.pipe(v.string(), v.description('Contact fax number.'))),
        first_name: v.optional(v.pipe(v.string(), v.description('Contact firstname.'))),
        last_name: v.optional(v.pipe(v.string(), v.description('Contact lastname.'))),
        organization_name: v.optional(v.pipe(v.string(), v.description('Your organization name.'))),
        phone_number: v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        address_city: v.optional(v.pipe(v.string(), v.description('Contact city.'))),
        address_country: v.optional(
          v.pipe(v.string(), v.description('Contact two-letter country code defined in ISO 3166.')),
        ),
        address_line_1: v.optional(v.pipe(v.string(), v.description('Contact address line 1.'))),
        address_line_2: v.optional(v.pipe(v.string(), v.description('Contact address line 2.'))),
        address_postal_code: v.optional(v.pipe(v.string(), v.description('Contact postal code.'))),
        address_state: v.optional(v.pipe(v.string(), v.description('Contact state.'))),
        custom_1: v.optional(v.pipe(v.string(), v.description('Contact custom 1 text.'))),
        custom_2: v.optional(v.pipe(v.string(), v.description('Contact custom 2 text.'))),
        custom_3: v.optional(v.pipe(v.string(), v.description('Contact custom 3 text.'))),
        custom_4: v.optional(v.pipe(v.string(), v.description('Contact custom 4 text.'))),
        email: v.optional(v.pipe(v.string(), v.description('Contact email.'))),
        fax_number: v.optional(v.pipe(v.string(), v.description('Contact fax number.'))),
        first_name: v.optional(v.pipe(v.string(), v.description('Contact firstname.'))),
        last_name: v.optional(v.pipe(v.string(), v.description('Contact lastname.'))),
        organization_name: v.optional(
          v.pipe(v.string(), v.description('Contact organization name.')),
        ),
        phone_number: v.optional(
          v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
        ),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getListsListIdExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}/export?filename={filename}',
      tags: ['Contact Lists'],
      summary: 'Export Contacts List',
    })
    .input(v.object({ filename: v.string(), list_id: v.string() })),
  postListsListIdImport: oc
    .route({
      method: 'POST',
      path: '/lists/{list_id}/import',
      tags: ['Contact Lists'],
      summary: 'Import Contacts to List',
    })
    .input(
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        field_order: v.pipe(
          v.array(v.any()),
          v.description('Your field order for your contact import file.'),
        ),
        file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
      }),
    ),
  getListsListIdImportFields: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}/import-fields',
      tags: ['Contact Lists'],
      summary: 'Get List of Acceptable Import Fields',
    })
    .input(v.object({ list_id: v.string() })),
  putListsListIdRemoveDuplicates: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}/remove-duplicates',
      tags: ['Contact Lists'],
      summary: 'Remove Duplicate Contacts',
    })
    .input(
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        fields: v.pipe(
          v.array(v.any()),
          v.description("List of Contact's fields to be used for checking."),
        ),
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
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        opt_out_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
    .input(v.object({ filename: v.string() })),
  getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/mms/history?q={q}&order_by={order_by}&date_from={date_from}&date_to={date_to}',
      tags: ['MMS'],
      summary: 'Get MMS History',
    })
    .input(
      v.object({ q: v.string(), order_by: v.string(), date_from: v.string(), date_to: v.string() }),
    ),
  postMmsPrice: oc
    .route({ method: 'POST', path: '/mms/price', tags: ['MMS'], summary: 'Get Price' })
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
      ),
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
    .input(v.object({ message_id: v.string() })),
  postMmsSend: oc
    .route({ method: 'POST', path: '/mms/send', tags: ['MMS'], summary: 'Send MMS' })
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The number to send from. Either leave blank or use a ClickSend number only.',
              ),
            ),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
      ),
    ),
  putMmsMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/mms/{message_id}/cancel',
      tags: ['MMS'],
      summary: 'Cancel MMS',
    })
    .input(v.object({ message_id: v.string() })),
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
    .input(v.object({ dedicated_number: v.string() })),
  getNumbersSearchCountrySearch1SearchType2: oc
    .route({
      method: 'GET',
      path: '/numbers/search/{country}?{search}=1&{search_type}=2',
      tags: ['Numbers'],
      summary: 'Search Dedicated Numbers by Country',
    })
    .input(
      v.object({
        country: v.string(),
        search: v.string(),
        search_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          areas: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description(
                'List of location where you want to send your campaign, and the quantity per location.',
              ),
            ),
          ),
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Campaign file urls. You can submit max 2 file urls.'),
          ),
          name: v.pipe(v.string(), v.description('Campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          size: v.pipe(v.string(), v.description('Campaign file size. It can be A5 or DL.')),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              areas: [
                { location_id: 22, quantity: 12 },
                { location_id: 21, quantity: 10 },
                { location_id: 21, quantity: 10 },
              ],
              custom_string: 'Custom String',
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://rest.clicksend.com/files/F3CA1167-381B-47FE-A146-3DF87BE7EEC2.pdf',
              ],
              name: 'My Campaign',
              schedule: 1477384503,
              size: 'A5',
              source: 'My Source',
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          areas: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description(
                'List of location where you want to send your campaign, and the quantity per location.',
              ),
            ),
          ),
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Campaign file urls. You can submit max 2 file urls.'),
          ),
          name: v.pipe(v.string(), v.description('Campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          size: v.pipe(v.string(), v.description('Campaign file size. It can be A5 or DL.')),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              areas: [
                { location_id: 1, quantity: 100 },
                { location_id: 2, quantity: 100 },
                { location_id: 3, quantity: 50 },
              ],
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              name: 'My Campaign',
              schedule: 1477032023,
              size: 'A5',
              source: 'wordpress',
            },
          ],
        }),
      ),
    ),
  getPostDirectMailLocationsSearchCountryQQuery: oc
    .route({
      method: 'GET',
      path: '/post/direct-mail/locations/search/{country}/?q={query}',
      tags: ['Post Direct Mail'],
      summary: 'Search Locations',
    })
    .input(v.object({ country: v.string(), query: v.string() })),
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
      v.union([
        v.pipe(
          v.object({
            content: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
          }),
          v.metadata({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
        ),
        v.pipe(
          v.object({
            address: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
          }),
          v.metadata({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
        ),
      ]),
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
    .input(v.object({ filename: v.string() })),
  postPostLettersPrice: oc
    .route({
      method: 'POST',
      path: '/post/letters/price',
      tags: ['Post Letter'],
      summary: 'Calculate Price',
    })
    .input(
      v.pipe(
        v.object({
          colour: v.optional(v.pipe(v.number(), v.description('Is it in colored?'))),
          duplex: v.optional(v.pipe(v.number(), v.description('Is it in duplex?'))),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          priority_post: v.optional(
            v.pipe(v.number(), v.description('Is it priority? 0 = Not Priority, 1 = Priority.')),
          ),
          recipients: v.optional(v.pipe(v.array(v.any()), v.description('Your recipients.'))),
          template_used: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              colour: 1,
              duplex: 0,
              file_url: 'http://yourdomain.com/file.pdf',
              priority_post: 0,
              recipients: [
                {
                  address_city: 'CITY',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: 'Address 2',
                  address_name: 'My Home Address',
                  address_postal_code: 123456,
                  address_state: 'State',
                  custom_string: 'Custom kn0ChLhwn6',
                  return_address_id: 1,
                  schedule: 1449573604,
                },
              ],
              template_used: 1,
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          colour: v.optional(
            v.pipe(v.number(), v.description('Is it in colour? 0 = Black and White, 1 = Colour.')),
          ),
          duplex: v.optional(
            v.pipe(v.number(), v.description('Is it in duplex? 0 = Simplex, 1 = Duplex.')),
          ),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          priority_post: v.optional(
            v.pipe(v.number(), v.description('Is it priority? 0 = Not Priority, 1 = Priority.')),
          ),
          recipients: v.optional(v.pipe(v.array(v.any()), v.description('Your recipients.'))),
          template_used: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              colour: 1,
              duplex: 0,
              file_url: 'http://yourdomain.com/file.pdf',
              priority_post: 0,
              recipients: [
                {
                  address_city: 'CITY',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: 'Address 2',
                  address_name: 'My Home Address',
                  address_postal_code: 123456,
                  address_state: 'State',
                  custom_string: 'Custom kn0ChLhwn6',
                  return_address_id: 1,
                  schedule: 1449573604,
                },
              ],
              template_used: 1,
            },
          ],
        }),
      ),
    ),
  getPostPostcardsExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/post/postcards/export?filename={filename}',
      tags: ['Postcards'],
      summary: 'Export Postcard History',
    })
    .input(v.object({ filename: v.string() })),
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
      v.pipe(
        v.object({
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Postcard file urls. You can submit max 2 file urls.'),
          ),
          recipients: v.pipe(v.array(v.any()), v.description('Your recipients.')),
        }),
        v.metadata({
          examples: [
            {
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              recipients: [
                {
                  address_city: 'City',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: '',
                  address_name: 'John Smith',
                  address_postal_code: '123456',
                  address_state: 'State',
                  custom_string: 'Custom abc123',
                  return_address_id: 1,
                },
              ],
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Postcard file urls. You can submit max 2 file urls.'),
          ),
          recipients: v.pipe(v.array(v.any()), v.description('Your recipients.')),
        }),
        v.metadata({
          examples: [
            {
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              recipients: [
                {
                  address_city: 'City',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: '',
                  address_name: 'John Smith',
                  address_postal_code: '123456',
                  address_state: 'State',
                  custom_string: 'Custom abc123',
                  return_address_id: 1,
                },
              ],
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          address_city: v.pipe(v.string(), v.description('Your address city.')),
          address_country: v.pipe(
            v.string(),
            v.description('Two-letter country code defined in ISO 3166.'),
          ),
          address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
          address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
          address_name: v.pipe(v.string(), v.description('Your address name.')),
          address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
          address_state: v.pipe(v.string(), v.description('Your address state.')),
        }),
        v.metadata({
          examples: [
            {
              address_city: 'Flynn',
              address_country: 'AU',
              address_line_1: 'Maritime Avenue',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: 6302,
              address_state: 'WA',
            },
          ],
        }),
      ),
    ),
  getPostReturnAddressesReturnAddressId: oc
    .route({
      method: 'GET',
      path: '/post/return-addresses/{return_address_id}',
      tags: ['Post Letter'],
      summary: 'Get Post Return Address',
    })
    .input(
      v.object({
        return_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        return_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        address_city: v.pipe(v.string(), v.description('Your address city.')),
        address_country: v.pipe(
          v.string(),
          v.description('Two-letter country code defined in ISO 3166.'),
        ),
        address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
        address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
        address_name: v.pipe(v.string(), v.description('Your address name.')),
        address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
        address_state: v.pipe(v.string(), v.description('Your address state.')),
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
      v.object({
        return_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getPricingCountryCurrencyCurrency: oc
    .route({
      method: 'GET',
      path: '/pricing/{country}?currency={currency}',
      tags: ['Pricing'],
      summary: 'Get Country Pricing',
    })
    .input(v.object({ country: v.string(), currency: v.string() })),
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
      v.pipe(
        v.object({
          bank_name: v.pipe(
            v.string(),
            v.description("Your bank's name that issued the credit card."),
          ),
          cvc: v.pipe(v.number(), v.description('Your CVC digits.')),
          expiry_month: v.pipe(v.number(), v.description('Your credit card expiry month.')),
          expiry_year: v.optional(
            v.pipe(v.number(), v.description('Your credit card expiry year.')),
          ),
          name: v.pipe(v.string(), v.description('Your name.')),
          number: v.optional(v.pipe(v.number(), v.description('Your credit card no.'))),
        }),
        v.metadata({
          examples: [
            {
              bank_name: 'Robotic Banking',
              cvc: '123',
              expiry_month: '05',
              expiry_year: '2016',
              name: 'Roland Robot',
              number: '5520000000000000',
            },
          ],
        }),
      ),
    ),
  getRechargePackagesCountryCountry: oc
    .route({
      method: 'GET',
      path: '/recharge/packages?country={country}',
      tags: ['Account Recharge'],
      summary: 'List of Packages',
    })
    .input(v.object({ country: v.string() })),
  putRechargePurchasePackageId: oc
    .route({
      method: 'PUT',
      path: '/recharge/purchase/{package_id}',
      tags: ['Account Recharge'],
      summary: 'Purchase a Package',
    })
    .input(
      v.object({
        package_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
    .input(v.object({ transaction_id: v.string() })),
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
      v.pipe(
        v.object({
          allow_public_signups: v.pipe(v.number(), v.description('Allow public signups.')),
          colour_navigation: v.pipe(v.string(), v.description('Colour navigation.')),
          company_name: v.pipe(v.string(), v.description('Company name.')),
          default_margin: v.pipe(v.number(), v.description('Default margin.')),
          default_margin_numbers: v.pipe(v.number(), v.description('Default margin numbers.')),
          logo_url_dark: v.pipe(v.string(), v.description('Logo URL (dark)')),
          logo_url_light: v.pipe(v.string(), v.description('Logo URL (light)')),
          subdomain: v.pipe(v.string(), v.description('Subdomain.')),
          trial_balance: v.pipe(v.number(), v.description('Trial balance.')),
        }),
        v.metadata({
          examples: [
            {
              allow_public_signups: 1,
              colour_navigation: '#9999FF',
              company_name: 'MyCompany',
              default_margin: 100,
              default_margin_numbers: 150,
              logo_url_dark: 'http://yourdomain.com/dark',
              logo_url_light: 'http://yourdomain.com/light',
              subdomain: 'subdomain',
              trial_balance: 50,
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Client country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe2@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe2',
            },
          ],
        }),
      ),
    ),
  postResellerAccountsPublic: oc
    .route({
      method: 'POST',
      path: '/reseller/accounts-public',
      tags: ['Reseller Accounts'],
      summary: 'Create Reseller Account - Public',
    })
    .input(
      v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Client country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          reseller_user_id: v.pipe(v.number(), v.description('Reseller User ID.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'AU',
              password: 'pass',
              reseller_user_id: 1,
              user_email: 'johnis@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Awesome',
              user_phone: '+61261063270',
              username: 'john_awesome',
            },
          ],
        }),
      ),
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
      v.object({
        client_user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        client_user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
        country: v.pipe(v.string(), v.description('Client country.')),
        password: v.pipe(v.string(), v.description('Your password.')),
        user_email: v.pipe(v.string(), v.description('Your email.')),
        user_first_name: v.pipe(v.string(), v.description('Your first name.')),
        user_last_name: v.pipe(v.string(), v.description('Your last name.')),
        user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
        username: v.pipe(v.string(), v.description('Your username.')),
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
      v.pipe(
        v.object({
          balance: v.pipe(v.number(), v.description('Your amount.')),
          client_user_id: v.pipe(v.string(), v.description('Your client user id.')),
          currency: v.pipe(v.string(), v.description('Your currency.')),
        }),
        v.metadata({ examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
      ),
    ),
  getResellerSubdomain: oc
    .route({
      method: 'GET',
      path: '/reseller/{subdomain}',
      tags: ['Reseller'],
      summary: 'Reseller By Subdomain',
      description: 'Get reseller setting by subdomin.',
    })
    .input(v.object({ subdomain: v.string() })),
  getSdkDownloadType: oc
    .route({ method: 'GET', path: '/sdk-download/{type}', tags: ['SDK'], summary: 'SDK Download' })
    .input(v.object({ type: v.string() })),
  getSearchContactsListsQQ: oc
    .route({
      method: 'GET',
      path: '/search/contacts-lists?q={q}',
      tags: ['Search'],
      summary: 'Search Contacts-Lists',
    })
    .input(v.object({ q: v.string() })),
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
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your campaign message.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.pipe(v.number(), v.description('Your list id.')),
          name: v.pipe(v.string(), v.description('Your campaign name.')),
        }),
        v.metadata({
          examples: [
            {
              body: '(First Name), this is your new campaign message.',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your campaign message.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.pipe(v.number(), v.description('Your list id.')),
          name: v.pipe(v.string(), v.description('Your campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          url_to_shorten: v.pipe(
            v.string(),
            v.description(
              'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
              schedule: 1444821615,
              url_to_shorten: 'http://yourdomain.com/',
            },
          ],
        }),
      ),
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
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        filename: v.string(),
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
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        sms_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        sms_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        body: v.pipe(v.string(), v.description('Your campaign message.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            ),
          ),
        ),
        list_id: v.pipe(v.number(), v.description('Your list id.')),
        name: v.pipe(v.string(), v.description('Your campaign name.')),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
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
      v.object({
        sms_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.pipe(
        v.object({
          email_address: v.pipe(v.string(), v.description('Your email address.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
      ),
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
      v.pipe(
        v.object({
          strip_string: v.pipe(
            v.string(),
            v.description('The string that you want to strip from the body of email.'),
          ),
        }),
        v.metadata({ examples: [{ strip_string: '~~~test~~~' }] }),
      ),
    ),
  getSmsEmailSmsStrippedStringsRuleId: oc
    .route({
      method: 'GET',
      path: '/sms/email-sms-stripped-strings/{rule_id}',
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Find Specific Stripped String',
    })
    .input(
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        strip_string: v.optional(
          v.pipe(
            v.string(),
            v.description('The string that you want to strip from the body of email.'),
          ),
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
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        email_address: v.pipe(v.string(), v.description('Your email address.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            ),
          ),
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
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getSmsHistoryExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/sms/history/export?filename={filename}',
      tags: ['SMS'],
      summary: 'Export SMS History',
    })
    .input(v.object({ filename: v.string() })),
  getSmsHistoryDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/sms/history?date_from={date_from}&date_to={date_to}',
      tags: ['SMS'],
      summary: 'Get all History',
      description:
        "**SMS Delivery Status**\n\n**Status (status field)**\n\n| Status | Description |\n|---|---|---|\n| `Completed` | Added to delivery queue. Waiting to be sent to the network.|\n| `Sent` | Message sent to the network.|\n| `Cancelled` | Message cancelled.|\n| `Scheduled` | Message scheduled.|\n| `WaitApproval` | Waiting approval by our team. This is temporary and will change to 'Sent' once approved. This only happens for a few messages that are flagged for approval by our automated spam-detection system.|\n\n**Status Codes (status_code field)**\n\n| Code | Text | Description |\n|---|---|---|\n| `200` | Sent by network| Temporary success|\n| `201` | Received on handset| Permanent success|\n| `300` | Delivery failure| Permanent failure|\n| `301` | Delivery failure| Permanent failure|\n| `302` | Delivery failure| Temporary failure - supplier routing issue|",
    })
    .input(v.object({ date_from: v.string(), date_to: v.string() })),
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
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
  putSmsInboundRead: oc
    .route({
      method: 'PUT',
      path: '/sms/inbound-read',
      tags: ['SMS'],
      summary: 'Mark all Inbound SMS as read',
    })
    .input(
      v.pipe(
        v.object({
          date_before: v.pipe(
            v.number(),
            v.description(
              'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
            ),
          ),
        }),
        v.metadata({ examples: [{ date_before: 1442398100 }] }),
      ),
    ),
  putSmsInboundReadMessageId: oc
    .route({
      method: 'PUT',
      path: '/sms/inbound-read/{message_id}',
      tags: ['SMS'],
      summary: 'Mark a specific Inbound SMS as read',
    })
    .input(v.object({ message_id: v.string() })),
  getSmsInboundOutboundMessageId: oc
    .route({
      method: 'GET',
      path: '/sms/inbound/{outbound_message_id}',
      tags: ['SMS'],
      summary: 'Get Specific Inbound - Pull',
    })
    .input(v.object({ outbound_message_id: v.string() })),
  postSmsPrice: oc
    .route({ method: 'POST', path: '/sms/price', tags: ['SMS'], summary: 'Calculate Price' })
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  from: 'sendmobile',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  from: 'sendlist',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                },
              ],
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
  putSmsReceiptsRead: oc
    .route({
      method: 'PUT',
      path: '/sms/receipts-read',
      tags: ['SMS'],
      summary: 'Mark Delivery Receipts as read',
    })
    .input(
      v.pipe(
        v.partial(
          v.object({
            date_before: v.pipe(
              v.number(),
              v.description(
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ date_before: 1441958441 }] }),
      ),
    ),
  getSmsReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/sms/receipts/{message_id}',
      tags: ['SMS'],
      summary: 'Get a Specific Delivery Receipt',
    })
    .input(v.object({ message_id: v.string() })),
  postSmsSend: oc
    .route({
      method: 'POST',
      path: '/sms/send',
      tags: ['SMS'],
      summary: 'Send an SMS',
      description: 'You can post **up to 1000 messages** with each API call.',
    })
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  from: 'sendmobile',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  from: 'sendlist',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                },
              ],
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your template body.')),
          template_name: v.pipe(v.string(), v.description('Your template name.')),
        }),
        v.metadata({
          examples: [
            {
              body: 'This is a sample content: H7YI68B3yk for this template.',
              template_name: 'Template 501916',
            },
          ],
        }),
      ),
    ),
  putSmsTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/sms/templates/{template_id}',
      tags: ['SMS Templates'],
      summary: 'Update a Template',
    })
    .input(
      v.object({
        template_id: v.string(),
        body: v.pipe(v.string(), v.description('Your template body.')),
        template_name: v.pipe(v.string(), v.description('Your template name.')),
      }),
    ),
  deleteSmsTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/sms/templates/{template_id}',
      tags: ['SMS Templates'],
      summary: 'Delete a Template',
    })
    .input(v.object({ template_id: v.string() })),
  putSmsMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/sms/{message_id}/cancel',
      tags: ['SMS'],
      summary: 'Cancel a Scheduled Message',
    })
    .input(v.object({ message_id: v.string() })),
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
      v.pipe(
        v.object({
          access_billing: v.optional(
            v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
          ),
          access_contacts: v.optional(
            v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
          ),
          access_reporting: v.optional(
            v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
          ),
          access_settings: v.optional(
            v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
          ),
          access_users: v.optional(
            v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
          ),
          api_username: v.pipe(v.string(), v.description('Your new api username.')),
          email: v.pipe(v.string(), v.description('Your new email.')),
          first_name: v.pipe(v.string(), v.description('Your firstname.')),
          last_name: v.pipe(v.string(), v.description('Your lastname.')),
          password: v.pipe(v.string(), v.description('Your new password.')),
          phone_number: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          share_campaigns: v.optional(
            v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
          ),
        }),
        v.metadata({
          examples: [
            {
              api_username: 'nameP99',
              email: 'testvrq@gmail.com',
              first_name: 'FirstnameeGPqV',
              last_name: 'LastnamePvjJp',
              password: 'pass',
              phone_number: '941-751-3278',
            },
          ],
        }),
      ),
    ),
  getSubaccountsSubaccountId: oc
    .route({
      method: 'GET',
      path: '/subaccounts/{subaccount_id}',
      tags: ['Subaccounts'],
      summary: 'Get a specific subaccount',
    })
    .input(v.object({ subaccount_id: v.string() })),
  putSubaccountsSubaccountId: oc
    .route({
      method: 'PUT',
      path: '/subaccounts/{subaccount_id}',
      tags: ['Subaccounts'],
      summary: 'Update a specific subaccount',
    })
    .input(
      v.object({
        subaccount_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        access_billing: v.optional(
          v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
        ),
        access_contacts: v.optional(
          v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
        ),
        access_reporting: v.optional(
          v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
        ),
        access_settings: v.optional(
          v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
        ),
        access_users: v.optional(
          v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
        ),
        email: v.optional(v.pipe(v.string(), v.description('Your new email.'))),
        first_name: v.optional(v.pipe(v.string(), v.description('Your firstname.'))),
        last_name: v.optional(v.pipe(v.string(), v.description('Your lastname.'))),
        password: v.optional(v.pipe(v.string(), v.description('Your new password.'))),
        phone_number: v.optional(
          v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
        ),
        share_campaigns: v.optional(
          v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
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
      v.object({
        subaccount_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        subaccount_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.union([
        v.pipe(
          v.object({
            content: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
            convert: v.pipe(
              v.string(),
              v.description('Conversion type: `fax`, `mms`, `csv` or `post`'),
            ),
          }),
          v.metadata({
            examples: [
              {
                content:
                  'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
              },
            ],
          }),
        ),
        v.object({
          convert: v.pipe(
            v.string(),
            v.description('Conversion type: `fax`, `mms`, `csv` or `post`'),
          ),
          file: v.pipe(v.string(), v.description('Your file.')),
        }),
      ]),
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
    .input(v.object({ filename: v.string() })),
  getVoiceHistoryDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/voice/history?date_from={date_from}&date_to={date_to}',
      tags: ['Voice'],
      summary: 'Get Voice History',
    })
    .input(v.object({ date_from: v.string(), date_to: v.string() })),
  getVoiceLang: oc.route({
    method: 'GET',
    path: '/voice/lang',
    tags: ['Voice'],
    summary: 'Voice Languages',
  }),
  postVoicePrice: oc
    .route({ method: 'POST', path: '/voice/price', tags: ['Voice'], summary: 'Calculate Price' })
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('The country of the recipient.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          lang: v.optional(
            v.pipe(
              v.string(),
              v.description('au (string, required) - See section on available languages.'),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          require_input: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
          voice: v.pipe(v.string(), v.description("Either 'female' or 'male'.")),
        }),
        v.metadata({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                  voice: 'female',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  list_id: 428,
                  require_input: 1,
                  schedule: 1436876011,
                  source: 'php',
                  voice: 'female',
                },
              ],
            },
          ],
        }),
      ),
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
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
  putVoiceReceiptsReadDateBeforeDateBefore: oc
    .route({
      method: 'PUT',
      path: '/voice/receipts-read?date_before={date_before}',
      tags: ['Voice'],
      summary: 'Marked Voice Receipts as Read',
    })
    .input(
      v.object({
        date_before: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  getVoiceReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/voice/receipts/{message_id}',
      tags: ['Voice'],
      summary: 'Get Specific Voice Receipt',
    })
    .input(v.object({ message_id: v.string() })),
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
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('The country of the recipient.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          lang: v.optional(
            v.pipe(
              v.string(),
              v.description('au (string, required) - See section on available languages.'),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
              ),
            ),
          ),
          machine_detection: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
              ),
            ),
          ),
          require_input: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
          voice: v.pipe(v.string(), v.description("Either 'female' or 'male'.")),
        }),
        v.metadata({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  machine_detection: 1,
                  require_input: 1,
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                  voice: 'female',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                  voice: 'female',
                },
              ],
            },
          ],
        }),
      ),
    ),
  putVoiceMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/voice/{message_id}/cancel',
      tags: ['Voice'],
      summary: 'Cancel a Specific Voice Call',
    })
    .input(v.object({ message_id: v.string() })),
}
