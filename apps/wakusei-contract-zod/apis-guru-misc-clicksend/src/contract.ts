import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z
        .object({
          account_name: z.string().meta({ description: 'Your delivery to value.' }),
          country: z.string().meta({ description: 'Your country.' }),
          password: z.string().meta({ description: 'Your password.' }),
          user_email: z.string().meta({ description: 'Your email.' }),
          user_first_name: z.string().meta({ description: 'Your first name.' }),
          user_last_name: z.string().meta({ description: 'Your last name.' }),
          user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          username: z.string().meta({ description: 'Your username.' }),
        })
        .meta({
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
  putAccount: oc
    .route({ method: 'PUT', path: '/account', tags: ['Account'], summary: 'Update Account' })
    .input(
      z
        .object({
          account_name: z.string().meta({ description: 'Your delivery to value.' }),
          country: z.string().meta({ description: 'Your country.' }),
          password: z.string().meta({ description: 'Your password.' }),
          private_uploads: z
            .number()
            .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
            .exactOptional(),
          setting_sms_hide_business_name: z
            .number()
            .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
            .exactOptional(),
          setting_sms_hide_your_number: z
            .number()
            .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
            .exactOptional(),
          timezone: z.string().meta({ description: 'Timezone.' }),
          user_email: z.string().meta({ description: 'Your email.' }),
          user_first_name: z.string().meta({ description: 'Your first name.' }),
          user_last_name: z.string().meta({ description: 'Your last name.' }),
          user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          username: z.string().meta({ description: 'Your username.' }),
        })
        .meta({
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
  putAccountVerifySend: oc
    .route({
      method: 'PUT',
      path: '/account-verify/send',
      tags: ['Account'],
      summary: 'Send account activation token',
    })
    .input(
      z
        .object({
          country: z.string().exactOptional(),
          type: z.string().exactOptional(),
          user_phone: z.string().exactOptional(),
        })
        .meta({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
    ),
  putAccountVerifyVerifyActivationToken: oc
    .route({
      method: 'PUT',
      path: '/account-verify/verify/{activation_token}',
      tags: ['Account'],
      summary: 'Verify new account',
    })
    .input(z.object({ activation_token: z.string() })),
  getAccountUsageYearMonthType: oc
    .route({
      method: 'GET',
      path: '/account/usage/{year}/{month}/{type}',
      tags: ['Account'],
      summary: 'Account Usage',
    })
    .input(
      z.object({
        year: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        month: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        type: z.string(),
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
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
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
  getAutomationsEmailReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/email/receipt/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
    })
    .input(
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.string().meta({ description: 'Action.' }).exactOptional(),
        action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
        enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
        match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }).exactOptional(),
        rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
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
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          action: z.string().meta({ description: 'Action' }),
          action_address: z.string().meta({ description: 'Action Address' }),
          dedicated_number: z.string().meta({ description: 'Decicated Number' }),
          enabled: z.number().meta({ description: 'Enable' }),
          rule_name: z.string().meta({ description: 'Rule Name' }),
        })
        .meta({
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
  getAutomationsFaxInboundInboundRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/fax/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      z.object({
        inbound_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        inbound_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.string().meta({ description: 'Action' }),
        action_address: z.string().meta({ description: 'Action Address' }),
        dedicated_number: z.string().meta({ description: 'Decicated Number' }),
        enabled: z.number().meta({ description: 'Enable' }),
        rule_name: z.string().meta({ description: 'Rule Name' }),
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
      z.object({
        inbound_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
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
  getAutomationsFaxReceiptsRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/fax/receipts/{rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a Specific Rule',
    })
    .input(
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.string().meta({ description: 'Action.' }).exactOptional(),
        action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
        enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
        match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }).exactOptional(),
        rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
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
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          dedicated_number: z.number().meta({ description: 'Dedicated Number.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          message_search_term: z.string().meta({ description: 'Message Search Term.' }),
          message_search_type: z
            .number()
            .meta({
              description:
                'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
            }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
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
  getAutomationsSmsInboundInboundRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/sms/inbound/{inbound_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      z.object({
        inbound_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        inbound_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.string().meta({ description: 'Action.' }),
        action_address: z.string().meta({ description: 'Action Address.' }),
        dedicated_number: z.string().meta({ description: 'Dedicated Number' }),
        enabled: z.number().meta({ description: 'Enabled.' }),
        message_search_term: z.string().meta({ description: 'Message Search Term.' }),
        message_search_type: z
          .number()
          .meta({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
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
      z.object({
        inbound_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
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
  getAutomationsSmsReceiptsReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/sms/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      z.object({
        receipt_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        receipt_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.string().meta({ description: 'Action.' }),
        action_address: z.string().meta({ description: 'Action Address.' }),
        enabled: z.number().meta({ description: 'Enabled.' }),
        match_type: z
          .number()
          .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
        rule_name: z.string().meta({ description: 'Rule Name.' }),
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
      z.object({
        receipt_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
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
  getAutomationsVoiceReceiptsReceiptRuleId: oc
    .route({
      method: 'GET',
      path: '/automations/voice/receipts/{receipt_rule_id}',
      tags: ['Automation Rules'],
      summary: 'Get a specific rule',
    })
    .input(
      z.object({
        receipt_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        receipt_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.string().meta({ description: 'Action.' }),
        action_address: z.string().meta({ description: 'Action Address.' }),
        enabled: z.number().meta({ description: 'Enabled.' }),
        match_type: z
          .number()
          .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
        rule_name: z.string().meta({ description: 'Rule Name.' }),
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
      z.object({
        receipt_rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          client_comments: z.string().meta({ description: "The user's comments." }).exactOptional(),
          description: z.string().meta({ description: 'The description of the message.' }),
          email_address: z.string().meta({ description: "The user's email address." }),
          message_id: z.string().meta({ description: 'The message id of the message.' }),
          type: z
            .string()
            .meta({
              description:
                'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
            }),
        })
        .meta({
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
      z
        .object({
          from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
          from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
          list_id: z.number().meta({ description: 'The list id you want to access.' }),
          name: z.string().meta({ description: 'The name of the sender.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email campaign.' }),
          template_id: z.number().meta({ description: 'The template id you want to use.' }),
        })
        .meta({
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
  postEmailCampaignsSend: oc
    .route({
      method: 'POST',
      path: '/email-campaigns/send',
      tags: ['Email Marketing'],
      summary: 'Create Email Campaign',
    })
    .input(
      z
        .object({
          from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
          from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
          list_id: z.number().meta({ description: 'The list id you want to access.' }),
          name: z.string().meta({ description: 'The name of the sender.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email campaign.' }),
          template_id: z.number().meta({ description: 'The template id you want to use.' }),
        })
        .meta({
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
  getEmailCampaignsCampaignIdHistory: oc
    .route({
      method: 'GET',
      path: '/email-campaigns/{campaign_id}/history',
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Campaign History',
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        email_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        email_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        from_email_address_id: z
          .number()
          .meta({ description: 'The allowed email address id.' })
          .exactOptional(),
        from_name: z
          .string()
          .meta({ description: 'The name that will appear on the email.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({ description: 'The list id you want to access.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the sender.' }).exactOptional(),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'The subject of the email campaign.' })
          .exactOptional(),
        template_id: z
          .number()
          .meta({ description: 'The template id you want to use.' })
          .exactOptional(),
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
      z.object({
        email_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        activation_token: z.string(),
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
      z
        .object({
          Body: z
            .string()
            .meta({ description: '{\n    "email_address" : "test222@user.com"\n}' })
            .exactOptional(),
          email_address: z.string().meta({ description: 'Your email.' }),
        })
        .meta({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
    ),
  getEmailAddressesEmailAddressId: oc
    .route({
      method: 'GET',
      path: '/email/addresses/{email_address_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Allowed Email Address',
    })
    .input(
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ filename: z.string() })),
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
    .input(z.object({ category_id: z.string() })),
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates: oc
    .route({
      method: 'GET',
      path: '/email/master-templates-categories/{category_id}/master-templates',
      tags: ['Email Marketing'],
      summary: 'Get All Templates For Category',
    })
    .input(z.object({ category_id: z.string() })),
  getEmailMasterTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/email/master-templates/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Get Specific Master Template',
    })
    .input(z.object({ template_id: z.string() })),
  postEmailPrice: oc
    .route({
      method: 'POST',
      path: '/email/price',
      tags: ['Transactional Email'],
      summary: 'Email Price',
    })
    .input(
      z
        .object({
          attachments: z
            .array(z.any())
            .meta({
              description: 'The attachments of the email. See sample request for more details.',
            }),
          bcc: z
            .array(z.any())
            .meta({ description: 'The bcc of the email. See sample request for more details.' })
            .exactOptional(),
          body: z.string().meta({ description: 'The content of the email.' }),
          cc: z
            .array(z.any())
            .meta({ description: 'The cc of the email. See sample request for more details.' })
            .exactOptional(),
          'from.email_address_id': z
            .number()
            .meta({ description: "The sender's email address id." }),
          'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email.' }),
          to: z
            .array(z.any())
            .meta({
              description: 'The recipients of the email. See sample request for more details.',
            }),
        })
        .meta({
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
  postEmailReceipts: oc
    .route({
      method: 'POST',
      path: '/email/receipts',
      tags: ['Transactional Email'],
      summary: 'Add a Test Delivery Receipt',
    })
    .input(
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
  postEmailSend: oc
    .route({
      method: 'POST',
      path: '/email/send',
      tags: ['Transactional Email'],
      summary: 'Email Send',
    })
    .input(
      z
        .object({
          attachments: z
            .array(z.any())
            .meta({ description: 'The attachments of the email.' })
            .exactOptional(),
          bcc: z
            .array(z.any())
            .meta({ description: 'The bcc of the email. Follows the same structure as `to`.' })
            .exactOptional(),
          body: z.string().meta({ description: 'The content of the email.' }),
          cc: z
            .array(z.any())
            .meta({ description: 'The cc of the email. Follows the same structure as `to`.' })
            .exactOptional(),
          'from.email_address_id': z
            .number()
            .meta({ description: "The sender's email address ID." }),
          'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          to: z.array(z.any()).meta({ description: 'The recipients of the email.' }),
        })
        .meta({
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
      z
        .object({
          template_id_master: z
            .number()
            .meta({ description: 'The ID of the master template you want to base on.' }),
          template_name: z
            .string()
            .meta({ description: 'The intended name for the new template.' }),
        })
        .meta({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
    ),
  postEmailTemplatesImagesTemplateId: oc
    .route({
      method: 'POST',
      path: '/email/templates-images/{template_id}',
      tags: ['Email Marketing'],
      summary: 'Upload Image to Specific Template',
    })
    .input(
      z.object({
        template_id: z.string(),
        image: z
          .string()
          .meta({ description: 'Uploads your selected image file.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'Uploads the image from the supplied URL.' })
          .exactOptional(),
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
      z.object({
        template_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        template_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        body: z.string().meta({ description: 'Your template body.' }),
        template_name: z.string().meta({ description: 'The intended name for the new template.' }),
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
      z.object({
        template_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ filename: z.string() })),
  getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy: oc
    .route({
      method: 'GET',
      path: '/fax/history?date_from={date_from}&date_to={date_to}&q={q}&order_by={order_by}',
      tags: ['Fax'],
      summary: 'Get Fax History',
      description: 'Get a list of Fax History.',
    })
    .input(
      z.object({
        date_from: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        date_to: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        q: z.string(),
        order_by: z.string(),
      }),
    ),
  postFaxPrice: oc
    .route({ method: 'POST', path: '/fax/price', tags: ['Fax'], summary: 'Calculate Price' })
    .input(
      z
        .object({
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          from: z
            .string()
            .meta({ description: 'Your sender id. Must be a valid fax number.' })
            .exactOptional(),
          from_email: z
            .string()
            .meta({ description: 'An email address where the reply should be emailed to.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          messages: z.array(z.any()).meta({ description: 'Your messages.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
  putFaxReceiptsRead: oc
    .route({
      method: 'PUT',
      path: '/fax/receipts-read',
      tags: ['Fax'],
      summary: 'Mark Fax Delivery Receipts as read',
    })
    .input(
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ date_before: 1441958441 }] }),
    ),
  getFaxReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/fax/receipts/{message_id}',
      tags: ['Fax'],
      summary: 'Get a Specific Fax Delivery Receipt',
    })
    .input(z.object({ message_id: z.string() })),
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
      z
        .object({
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          from: z
            .string()
            .meta({ description: 'Your sender id. Must be a valid fax number.' })
            .exactOptional(),
          from_email: z
            .string()
            .meta({ description: 'An email address where the reply should be emailed to.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          messages: z.array(z.any()).meta({ description: 'Your messages.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
  putForgotPassword: oc
    .route({
      method: 'PUT',
      path: '/forgot-password',
      tags: ['Forgot Account'],
      summary: 'Forgot Password',
    })
    .input(
      z
        .object({ username: z.string().meta({ description: 'Your username.' }) })
        .meta({ examples: [{ username: '0F6pKiiuca' }] }),
    ),
  putForgotPasswordVerify: oc
    .route({
      method: 'PUT',
      path: '/forgot-password/verify',
      tags: ['Forgot Account'],
      summary: 'Verify Forgot Password',
    })
    .input(
      z
        .object({
          activation_token: z.string().meta({ description: 'Your email activation token.' }),
          password: z.string().meta({ description: 'Your new password.' }),
          subaccount_id: z.number().meta({ description: 'Your subaccount id.' }),
        })
        .meta({
          examples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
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
      z
        .object({
          country: z
            .string()
            .meta({
              description:
                'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
            })
            .exactOptional(),
          email: z
            .string()
            .meta({ description: 'Your email. This is required if phone_number is not present.' })
            .exactOptional(),
          phone_number: z
            .number()
            .meta({ description: 'Your phone number. This is required if email is not present.' })
            .exactOptional(),
        })
        .meta({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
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
      z
        .object({ list_name: z.string().meta({ description: 'Your contact list name.' }) })
        .meta({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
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
      z.object({
        from_list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        to_list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        list_name: z.string().meta({ description: 'Your new contact list name.' }).exactOptional(),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
        address_country: z
          .string()
          .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
          .exactOptional(),
        address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
        address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
        address_postal_code: z
          .string()
          .meta({ description: 'Contact postal code.' })
          .exactOptional(),
        address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
        custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
        custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
        custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
        custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
        email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
        fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
        first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
        last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
        organization_name: z
          .string()
          .meta({ description: 'Your organization name.' })
          .exactOptional(),
        phone_number: z.string().meta({ description: 'Contact phone number in E.164 format.' }),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
        address_country: z
          .string()
          .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
          .exactOptional(),
        address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
        address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
        address_postal_code: z
          .string()
          .meta({ description: 'Contact postal code.' })
          .exactOptional(),
        address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
        custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
        custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
        custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
        custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
        email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
        fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
        first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
        last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
        organization_name: z
          .string()
          .meta({ description: 'Contact organization name.' })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Contact phone number in E.164 format.' })
          .exactOptional(),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ filename: z.string(), list_id: z.string() })),
  postListsListIdImport: oc
    .route({
      method: 'POST',
      path: '/lists/{list_id}/import',
      tags: ['Contact Lists'],
      summary: 'Import Contacts to List',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        field_order: z
          .array(z.any())
          .meta({ description: 'Your field order for your contact import file.' }),
        file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
      }),
    ),
  getListsListIdImportFields: oc
    .route({
      method: 'GET',
      path: '/lists/{list_id}/import-fields',
      tags: ['Contact Lists'],
      summary: 'Get List of Acceptable Import Fields',
    })
    .input(z.object({ list_id: z.string() })),
  putListsListIdRemoveDuplicates: oc
    .route({
      method: 'PUT',
      path: '/lists/{list_id}/remove-duplicates',
      tags: ['Contact Lists'],
      summary: 'Remove Duplicate Contacts',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        fields: z
          .array(z.any())
          .meta({ description: "List of Contact's fields to be used for checking." }),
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
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        opt_out_list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ filename: z.string() })),
  getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/mms/history?q={q}&order_by={order_by}&date_from={date_from}&date_to={date_to}',
      tags: ['MMS'],
      summary: 'Get MMS History',
    })
    .input(
      z.object({ q: z.string(), order_by: z.string(), date_from: z.string(), date_to: z.string() }),
    ),
  postMmsPrice: oc
    .route({ method: 'POST', path: '/mms/price', tags: ['MMS'], summary: 'Get Price' })
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          from_email: z
            .string()
            .meta({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          media_file: z.string().meta({ description: 'Media file you want to send.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
    .input(z.object({ message_id: z.string() })),
  postMmsSend: oc
    .route({ method: 'POST', path: '/mms/send', tags: ['MMS'], summary: 'Send MMS' })
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'The number to send from. Either leave blank or use a ClickSend number only.',
            })
            .exactOptional(),
          from_email: z
            .string()
            .meta({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          media_file: z.string().meta({ description: 'Media file you want to send.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
  putMmsMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/mms/{message_id}/cancel',
      tags: ['MMS'],
      summary: 'Cancel MMS',
    })
    .input(z.object({ message_id: z.string() })),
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
    .input(z.object({ dedicated_number: z.string() })),
  getNumbersSearchCountrySearch1SearchType2: oc
    .route({
      method: 'GET',
      path: '/numbers/search/{country}?{search}=1&{search_type}=2',
      tags: ['Numbers'],
      summary: 'Search Dedicated Numbers by Country',
    })
    .input(
      z.object({
        country: z.string(),
        search: z.string(),
        search_type: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          areas: z
            .array(z.any())
            .meta({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            })
            .exactOptional(),
          file_urls: z
            .array(z.any())
            .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
          name: z.string().meta({ description: 'Campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
        })
        .meta({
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
  postPostDirectMailCampaignsSend: oc
    .route({
      method: 'POST',
      path: '/post/direct-mail/campaigns/send',
      tags: ['Post Direct Mail'],
      summary: 'Create New Campaign',
      description: 'Create new direct mail campaign.',
    })
    .input(
      z
        .object({
          areas: z
            .array(z.any())
            .meta({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            })
            .exactOptional(),
          file_urls: z
            .array(z.any())
            .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
          name: z.string().meta({ description: 'Campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
        })
        .meta({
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
  getPostDirectMailLocationsSearchCountryQQuery: oc
    .route({
      method: 'GET',
      path: '/post/direct-mail/locations/search/{country}/?q={query}',
      tags: ['Post Direct Mail'],
      summary: 'Search Locations',
    })
    .input(z.object({ country: z.string(), query: z.string() })),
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
      z.union([
        z
          .object({
            content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          })
          .meta({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
        z
          .object({
            address: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          })
          .meta({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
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
    .input(z.object({ filename: z.string() })),
  postPostLettersPrice: oc
    .route({
      method: 'POST',
      path: '/post/letters/price',
      tags: ['Post Letter'],
      summary: 'Calculate Price',
    })
    .input(
      z
        .object({
          colour: z.number().meta({ description: 'Is it in colored?' }).exactOptional(),
          duplex: z.number().meta({ description: 'Is it in duplex?' }).exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          priority_post: z
            .number()
            .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
            .exactOptional(),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
          template_used: z
            .number()
            .meta({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            })
            .exactOptional(),
        })
        .meta({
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
      z
        .object({
          colour: z
            .number()
            .meta({ description: 'Is it in colour? 0 = Black and White, 1 = Colour.' })
            .exactOptional(),
          duplex: z
            .number()
            .meta({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          priority_post: z
            .number()
            .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
            .exactOptional(),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
          template_used: z
            .number()
            .meta({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            })
            .exactOptional(),
        })
        .meta({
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
  getPostPostcardsExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/post/postcards/export?filename={filename}',
      tags: ['Postcards'],
      summary: 'Export Postcard History',
    })
    .input(z.object({ filename: z.string() })),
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
      z
        .object({
          file_urls: z
            .array(z.any())
            .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
        })
        .meta({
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
      z
        .object({
          file_urls: z
            .array(z.any())
            .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
        })
        .meta({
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
      z
        .object({
          address_city: z.string().meta({ description: 'Your address city.' }),
          address_country: z
            .string()
            .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
          address_line_1: z.string().meta({ description: 'Your address line 1.' }),
          address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
          address_name: z.string().meta({ description: 'Your address name.' }),
          address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
          address_state: z.string().meta({ description: 'Your address state.' }),
        })
        .meta({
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
  getPostReturnAddressesReturnAddressId: oc
    .route({
      method: 'GET',
      path: '/post/return-addresses/{return_address_id}',
      tags: ['Post Letter'],
      summary: 'Get Post Return Address',
    })
    .input(
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        address_city: z.string().meta({ description: 'Your address city.' }),
        address_country: z
          .string()
          .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
        address_line_1: z.string().meta({ description: 'Your address line 1.' }),
        address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
        address_name: z.string().meta({ description: 'Your address name.' }),
        address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
        address_state: z.string().meta({ description: 'Your address state.' }),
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
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ country: z.string(), currency: z.string() })),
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
      z
        .object({
          bank_name: z
            .string()
            .meta({ description: "Your bank's name that issued the credit card." }),
          cvc: z.number().meta({ description: 'Your CVC digits.' }),
          expiry_month: z.number().meta({ description: 'Your credit card expiry month.' }),
          expiry_year: z
            .number()
            .meta({ description: 'Your credit card expiry year.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Your name.' }),
          number: z.number().meta({ description: 'Your credit card no.' }).exactOptional(),
        })
        .meta({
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
  getRechargePackagesCountryCountry: oc
    .route({
      method: 'GET',
      path: '/recharge/packages?country={country}',
      tags: ['Account Recharge'],
      summary: 'List of Packages',
    })
    .input(z.object({ country: z.string() })),
  putRechargePurchasePackageId: oc
    .route({
      method: 'PUT',
      path: '/recharge/purchase/{package_id}',
      tags: ['Account Recharge'],
      summary: 'Purchase a Package',
    })
    .input(
      z.object({
        package_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ transaction_id: z.string() })),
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
      z
        .object({
          allow_public_signups: z.number().meta({ description: 'Allow public signups.' }),
          colour_navigation: z.string().meta({ description: 'Colour navigation.' }),
          company_name: z.string().meta({ description: 'Company name.' }),
          default_margin: z.number().meta({ description: 'Default margin.' }),
          default_margin_numbers: z.number().meta({ description: 'Default margin numbers.' }),
          logo_url_dark: z.string().meta({ description: 'Logo URL (dark)' }),
          logo_url_light: z.string().meta({ description: 'Logo URL (light)' }),
          subdomain: z.string().meta({ description: 'Subdomain.' }),
          trial_balance: z.number().meta({ description: 'Trial balance.' }),
        })
        .meta({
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
      z
        .object({
          account_name: z.string().meta({ description: 'Your delivery to value.' }),
          country: z.string().meta({ description: 'Client country.' }),
          password: z.string().meta({ description: 'Your password.' }),
          user_email: z.string().meta({ description: 'Your email.' }),
          user_first_name: z.string().meta({ description: 'Your first name.' }),
          user_last_name: z.string().meta({ description: 'Your last name.' }),
          user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          username: z.string().meta({ description: 'Your username.' }),
        })
        .meta({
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
  postResellerAccountsPublic: oc
    .route({
      method: 'POST',
      path: '/reseller/accounts-public',
      tags: ['Reseller Accounts'],
      summary: 'Create Reseller Account - Public',
    })
    .input(
      z
        .object({
          account_name: z.string().meta({ description: 'Your delivery to value.' }),
          country: z.string().meta({ description: 'Client country.' }),
          password: z.string().meta({ description: 'Your password.' }),
          reseller_user_id: z.number().meta({ description: 'Reseller User ID.' }),
          user_email: z.string().meta({ description: 'Your email.' }),
          user_first_name: z.string().meta({ description: 'Your first name.' }),
          user_last_name: z.string().meta({ description: 'Your last name.' }),
          user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          username: z.string().meta({ description: 'Your username.' }),
        })
        .meta({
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
  getResellerAccountsClientUserId: oc
    .route({
      method: 'GET',
      path: '/reseller/accounts/{client_user_id}',
      tags: ['Reseller Accounts'],
      summary: 'Get Reseller Account',
      description: 'Get a specific reseller account.',
    })
    .input(
      z.object({
        client_user_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        client_user_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        account_name: z.string().meta({ description: 'Your delivery to value.' }),
        country: z.string().meta({ description: 'Client country.' }),
        password: z.string().meta({ description: 'Your password.' }),
        user_email: z.string().meta({ description: 'Your email.' }),
        user_first_name: z.string().meta({ description: 'Your first name.' }),
        user_last_name: z.string().meta({ description: 'Your last name.' }),
        user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
        username: z.string().meta({ description: 'Your username.' }),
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
      z
        .object({
          balance: z.number().meta({ description: 'Your amount.' }),
          client_user_id: z.string().meta({ description: 'Your client user id.' }),
          currency: z.string().meta({ description: 'Your currency.' }),
        })
        .meta({ examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
    ),
  getResellerSubdomain: oc
    .route({
      method: 'GET',
      path: '/reseller/{subdomain}',
      tags: ['Reseller'],
      summary: 'Reseller By Subdomain',
      description: 'Get reseller setting by subdomin.',
    })
    .input(z.object({ subdomain: z.string() })),
  getSdkDownloadType: oc
    .route({ method: 'GET', path: '/sdk-download/{type}', tags: ['SDK'], summary: 'SDK Download' })
    .input(z.object({ type: z.string() })),
  getSearchContactsListsQQ: oc
    .route({
      method: 'GET',
      path: '/search/contacts-lists?q={q}',
      tags: ['Search'],
      summary: 'Search Contacts-Lists',
    })
    .input(z.object({ q: z.string() })),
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
      z
        .object({
          body: z.string().meta({ description: 'Your campaign message.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z.number().meta({ description: 'Your list id.' }),
          name: z.string().meta({ description: 'Your campaign name.' }),
        })
        .meta({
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
      z
        .object({
          body: z.string().meta({ description: 'Your campaign message.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z.number().meta({ description: 'Your list id.' }),
          name: z.string().meta({ description: 'Your campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          url_to_shorten: z
            .string()
            .meta({
              description:
                'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
            }),
        })
        .meta({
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
  getSmsCampaignsCampaignIdLinkExportFilenameFilename: oc
    .route({
      method: 'GET',
      path: '/sms-campaigns/{campaign_id}/link-export?filename={filename}',
      tags: ['SMS Campaigns'],
      summary: 'Link Tracking Export',
      description: 'Compile all link tracking for the specified campaign into a CSV for download.',
    })
    .input(
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        filename: z.string(),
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
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        sms_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        sms_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        body: z.string().meta({ description: 'Your campaign message.' }),
        from: z
          .string()
          .meta({
            description:
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          })
          .exactOptional(),
        list_id: z.number().meta({ description: 'Your list id.' }),
        name: z.string().meta({ description: 'Your campaign name.' }),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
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
      z.object({
        sms_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z
        .object({
          email_address: z.string().meta({ description: 'Your email address.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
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
      z
        .object({
          strip_string: z
            .string()
            .meta({ description: 'The string that you want to strip from the body of email.' }),
        })
        .meta({ examples: [{ strip_string: '~~~test~~~' }] }),
    ),
  getSmsEmailSmsStrippedStringsRuleId: oc
    .route({
      method: 'GET',
      path: '/sms/email-sms-stripped-strings/{rule_id}',
      tags: ['Email-to-SMS Stripped Strings'],
      summary: 'Find Specific Stripped String',
    })
    .input(
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        strip_string: z
          .string()
          .meta({ description: 'The string that you want to strip from the body of email.' })
          .exactOptional(),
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
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        email_address: z.string().meta({ description: 'Your email address.' }),
        from: z
          .string()
          .meta({
            description:
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          })
          .exactOptional(),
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
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ filename: z.string() })),
  getSmsHistoryDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/sms/history?date_from={date_from}&date_to={date_to}',
      tags: ['SMS'],
      summary: 'Get all History',
      description:
        "**SMS Delivery Status**\n\n**Status (status field)**\n\n| Status | Description |\n|---|---|---|\n| `Completed` | Added to delivery queue. Waiting to be sent to the network.|\n| `Sent` | Message sent to the network.|\n| `Cancelled` | Message cancelled.|\n| `Scheduled` | Message scheduled.|\n| `WaitApproval` | Waiting approval by our team. This is temporary and will change to 'Sent' once approved. This only happens for a few messages that are flagged for approval by our automated spam-detection system.|\n\n**Status Codes (status_code field)**\n\n| Code | Text | Description |\n|---|---|---|\n| `200` | Sent by network| Temporary success|\n| `201` | Received on handset| Permanent success|\n| `300` | Delivery failure| Permanent failure|\n| `301` | Delivery failure| Permanent failure|\n| `302` | Delivery failure| Temporary failure - supplier routing issue|",
    })
    .input(z.object({ date_from: z.string(), date_to: z.string() })),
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
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
  putSmsInboundRead: oc
    .route({
      method: 'PUT',
      path: '/sms/inbound-read',
      tags: ['SMS'],
      summary: 'Mark all Inbound SMS as read',
    })
    .input(
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
            }),
        })
        .meta({ examples: [{ date_before: 1442398100 }] }),
    ),
  putSmsInboundReadMessageId: oc
    .route({
      method: 'PUT',
      path: '/sms/inbound-read/{message_id}',
      tags: ['SMS'],
      summary: 'Mark a specific Inbound SMS as read',
    })
    .input(z.object({ message_id: z.string() })),
  getSmsInboundOutboundMessageId: oc
    .route({
      method: 'GET',
      path: '/sms/inbound/{outbound_message_id}',
      tags: ['SMS'],
      summary: 'Get Specific Inbound - Pull',
    })
    .input(z.object({ outbound_message_id: z.string() })),
  postSmsPrice: oc
    .route({ method: 'POST', path: '/sms/price', tags: ['SMS'], summary: 'Calculate Price' })
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
  putSmsReceiptsRead: oc
    .route({
      method: 'PUT',
      path: '/sms/receipts-read',
      tags: ['SMS'],
      summary: 'Mark Delivery Receipts as read',
    })
    .input(
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ date_before: 1441958441 }] }),
    ),
  getSmsReceiptsMessageId: oc
    .route({
      method: 'GET',
      path: '/sms/receipts/{message_id}',
      tags: ['SMS'],
      summary: 'Get a Specific Delivery Receipt',
    })
    .input(z.object({ message_id: z.string() })),
  postSmsSend: oc
    .route({
      method: 'POST',
      path: '/sms/send',
      tags: ['SMS'],
      summary: 'Send an SMS',
      description: 'You can post **up to 1000 messages** with each API call.',
    })
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          from_email: z
            .string()
            .meta({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
      z
        .object({
          body: z.string().meta({ description: 'Your template body.' }),
          template_name: z.string().meta({ description: 'Your template name.' }),
        })
        .meta({
          examples: [
            {
              body: 'This is a sample content: H7YI68B3yk for this template.',
              template_name: 'Template 501916',
            },
          ],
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
      z.object({
        template_id: z.string(),
        body: z.string().meta({ description: 'Your template body.' }),
        template_name: z.string().meta({ description: 'Your template name.' }),
      }),
    ),
  deleteSmsTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/sms/templates/{template_id}',
      tags: ['SMS Templates'],
      summary: 'Delete a Template',
    })
    .input(z.object({ template_id: z.string() })),
  putSmsMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/sms/{message_id}/cancel',
      tags: ['SMS'],
      summary: 'Cancel a Scheduled Message',
    })
    .input(z.object({ message_id: z.string() })),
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
      z
        .object({
          access_billing: z
            .number()
            .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
            .exactOptional(),
          access_contacts: z
            .number()
            .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
            .exactOptional(),
          access_reporting: z
            .number()
            .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
            .exactOptional(),
          access_settings: z
            .number()
            .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
            .exactOptional(),
          access_users: z
            .number()
            .meta({ description: 'Your access users flag value, must be 1 or 0.' })
            .exactOptional(),
          api_username: z.string().meta({ description: 'Your new api username.' }),
          email: z.string().meta({ description: 'Your new email.' }),
          first_name: z.string().meta({ description: 'Your firstname.' }),
          last_name: z.string().meta({ description: 'Your lastname.' }),
          password: z.string().meta({ description: 'Your new password.' }),
          phone_number: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          share_campaigns: z
            .number()
            .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
            .exactOptional(),
        })
        .meta({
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
  getSubaccountsSubaccountId: oc
    .route({
      method: 'GET',
      path: '/subaccounts/{subaccount_id}',
      tags: ['Subaccounts'],
      summary: 'Get a specific subaccount',
    })
    .input(z.object({ subaccount_id: z.string() })),
  putSubaccountsSubaccountId: oc
    .route({
      method: 'PUT',
      path: '/subaccounts/{subaccount_id}',
      tags: ['Subaccounts'],
      summary: 'Update a specific subaccount',
    })
    .input(
      z.object({
        subaccount_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        access_billing: z
          .number()
          .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
          .exactOptional(),
        access_contacts: z
          .number()
          .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
          .exactOptional(),
        access_reporting: z
          .number()
          .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
          .exactOptional(),
        access_settings: z
          .number()
          .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
          .exactOptional(),
        access_users: z
          .number()
          .meta({ description: 'Your access users flag value, must be 1 or 0.' })
          .exactOptional(),
        email: z.string().meta({ description: 'Your new email.' }).exactOptional(),
        first_name: z.string().meta({ description: 'Your firstname.' }).exactOptional(),
        last_name: z.string().meta({ description: 'Your lastname.' }).exactOptional(),
        password: z.string().meta({ description: 'Your new password.' }).exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Your phone number in E.164 format.' })
          .exactOptional(),
        share_campaigns: z
          .number()
          .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
          .exactOptional(),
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
      z.object({
        subaccount_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        subaccount_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.union([
        z
          .object({
            content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
            convert: z
              .string()
              .meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
          })
          .meta({
            examples: [
              {
                content:
                  'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
              },
            ],
          }),
        z.object({
          convert: z
            .string()
            .meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
          file: z.string().meta({ description: 'Your file.' }),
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
    .input(z.object({ filename: z.string() })),
  getVoiceHistoryDateFromDateFromDateToDateTo: oc
    .route({
      method: 'GET',
      path: '/voice/history?date_from={date_from}&date_to={date_to}',
      tags: ['Voice'],
      summary: 'Get Voice History',
    })
    .input(z.object({ date_from: z.string(), date_to: z.string() })),
  getVoiceLang: oc.route({
    method: 'GET',
    path: '/voice/lang',
    tags: ['Voice'],
    summary: 'Voice Languages',
  }),
  postVoicePrice: oc
    .route({ method: 'POST', path: '/voice/price', tags: ['Voice'], summary: 'Calculate Price' })
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z
            .string()
            .meta({ description: 'The country of the recipient.' })
            .exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          lang: z
            .string()
            .meta({ description: 'au (string, required) - See section on available languages.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          require_input: z
            .number()
            .meta({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
          voice: z.string().meta({ description: "Either 'female' or 'male'." }),
        })
        .meta({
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
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
  putVoiceReceiptsReadDateBeforeDateBefore: oc
    .route({
      method: 'PUT',
      path: '/voice/receipts-read?date_before={date_before}',
      tags: ['Voice'],
      summary: 'Marked Voice Receipts as Read',
    })
    .input(
      z.object({
        date_before: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
    .input(z.object({ message_id: z.string() })),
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
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z
            .string()
            .meta({ description: 'The country of the recipient.' })
            .exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          lang: z
            .string()
            .meta({ description: 'au (string, required) - See section on available languages.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description:
                "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
            })
            .exactOptional(),
          machine_detection: z
            .number()
            .meta({
              description:
                'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
            })
            .exactOptional(),
          require_input: z
            .number()
            .meta({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
          voice: z.string().meta({ description: "Either 'female' or 'male'." }),
        })
        .meta({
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
  putVoiceMessageIdCancel: oc
    .route({
      method: 'PUT',
      path: '/voice/{message_id}/cancel',
      tags: ['Voice'],
      summary: 'Cancel a Specific Voice Call',
    })
    .input(z.object({ message_id: z.string() })),
}
