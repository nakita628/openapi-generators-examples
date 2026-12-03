import { os } from '@orpc/server'
import * as z from 'zod'

export const getAutomationsEmailReceipt = os
  .route({
    method: 'GET',
    path: '/automations/email/receipt',
    tags: ['Automation Rules'],
    summary: 'List Rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsEmailReceipt = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsEmailReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationsEmailReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsEmailReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsFaxInbound = os
  .route({
    method: 'GET',
    path: '/automations/fax/inbound',
    tags: ['Automation Rules'],
    summary: 'List rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsFaxInbound = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsFaxInboundInboundRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationsFaxInboundInboundRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsFaxInboundInboundRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsFaxReceipts = os
  .route({
    method: 'GET',
    path: '/automations/fax/receipts',
    tags: ['Automation Rules'],
    summary: 'List Rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsFaxReceipts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsFaxReceiptsRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationsFaxReceiptsRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsFaxReceiptsRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsSmsInbound = os
  .route({
    method: 'GET',
    path: '/automations/sms/inbound',
    tags: ['Automation Rules'],
    summary: 'List rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsSmsInbound = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsSmsInboundInboundRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationsSmsInboundInboundRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsSmsInboundInboundRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsSmsReceipts = os
  .route({
    method: 'GET',
    path: '/automations/sms/receipts',
    tags: ['Automation Rules'],
    summary: 'List rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsSmsReceipts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsSmsReceiptsReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationsSmsReceiptsReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsSmsReceiptsReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsVoiceReceipts = os
  .route({
    method: 'GET',
    path: '/automations/voice/receipts',
    tags: ['Automation Rules'],
    summary: 'List rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationsVoiceReceipts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationsVoiceReceiptsReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationsVoiceReceiptsReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationsVoiceReceiptsReceiptRuleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
