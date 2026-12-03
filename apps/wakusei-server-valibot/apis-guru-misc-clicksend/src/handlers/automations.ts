import { os } from '@orpc/server'
import * as v from 'valibot'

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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
