import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe('Match Type. 0=All reports.'),
      rule_name: type('string').describe('Rule Name.'),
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
    type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      action: type('string').describe('Action'),
      action_address: type('string').describe('Action Address'),
      dedicated_number: type('string').describe('Decicated Number'),
      enabled: type('number').describe('Enable'),
      rule_name: type('string').describe('Rule Name'),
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
    type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe('Match Type. 0=All reports.'),
      rule_name: type('string').describe('Rule Name.'),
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
    type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe(
        'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      ),
      rule_name: type('string').describe('Rule Name.'),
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
    type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe(
        'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      ),
      rule_name: type('string').describe('Rule Name.'),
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
    type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
