import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomationsEmailReceipt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsEmailReceipt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsEmailReceiptRuleId: t.procedure
    .input(v.object({ rule_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsEmailReceiptRuleId: t.procedure
    .input(
      v.object({
        rule_id: v.number(),
        action: v.optional(v.pipe(v.string(), v.description('Action.'))),
        action_address: v.optional(v.pipe(v.string(), v.description('Action Address.'))),
        enabled: v.optional(v.pipe(v.number(), v.description('Enabled.'))),
        match_type: v.optional(v.pipe(v.number(), v.description('Match Type. 0=All reports.'))),
        rule_name: v.optional(v.pipe(v.string(), v.description('Rule Name.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsEmailReceiptRuleId: t.procedure
    .input(v.object({ rule_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxInbound: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInboundInboundRuleId: t.procedure
    .input(v.object({ inbound_rule_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsFaxInboundInboundRuleId: t.procedure
    .input(
      v.object({
        inbound_rule_id: v.number(),
        action: v.pipe(v.string(), v.description('Action')),
        action_address: v.pipe(v.string(), v.description('Action Address')),
        dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
        enabled: v.pipe(v.number(), v.description('Enable')),
        rule_name: v.pipe(v.string(), v.description('Rule Name')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxInboundInboundRuleId: t.procedure
    .input(v.object({ inbound_rule_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceiptsRuleId: t.procedure
    .input(v.object({ rule_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsFaxReceiptsRuleId: t.procedure
    .input(
      v.object({
        rule_id: v.number(),
        action: v.optional(v.pipe(v.string(), v.description('Action.'))),
        action_address: v.optional(v.pipe(v.string(), v.description('Action Address.'))),
        enabled: v.optional(v.pipe(v.number(), v.description('Enabled.'))),
        match_type: v.optional(v.pipe(v.number(), v.description('Match Type. 0=All reports.'))),
        rule_name: v.optional(v.pipe(v.string(), v.description('Rule Name.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxReceiptsRuleId: t.procedure
    .input(v.object({ rule_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsInbound: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInboundInboundRuleId: t.procedure
    .input(v.object({ inbound_rule_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsInboundInboundRuleId: t.procedure
    .input(
      v.object({
        inbound_rule_id: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsInboundInboundRuleId: t.procedure
    .input(v.object({ inbound_rule_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(v.object({ receipt_rule_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(
      v.object({
        receipt_rule_id: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(v.object({ receipt_rule_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsVoiceReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(v.object({ receipt_rule_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(
      v.object({
        receipt_rule_id: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(v.object({ receipt_rule_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
