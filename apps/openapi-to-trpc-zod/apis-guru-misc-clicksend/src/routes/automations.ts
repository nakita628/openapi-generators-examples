import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomationsEmailReceipt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsEmailReceipt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsEmailReceiptRuleId: t.procedure
    .input(z.object({ rule_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsEmailReceiptRuleId: t.procedure
    .input(
      z.object({
        rule_id: z.number(),
        action: z.string().meta({ description: 'Action.' }).exactOptional(),
        action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
        enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
        match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }).exactOptional(),
        rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsEmailReceiptRuleId: t.procedure
    .input(z.object({ rule_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxInbound: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxInboundInboundRuleId: t.procedure
    .input(z.object({ inbound_rule_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsFaxInboundInboundRuleId: t.procedure
    .input(
      z.object({
        inbound_rule_id: z.number(),
        action: z.string().meta({ description: 'Action' }),
        action_address: z.string().meta({ description: 'Action Address' }),
        dedicated_number: z.string().meta({ description: 'Decicated Number' }),
        enabled: z.number().meta({ description: 'Enable' }),
        rule_name: z.string().meta({ description: 'Rule Name' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxInboundInboundRuleId: t.procedure
    .input(z.object({ inbound_rule_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsFaxReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsFaxReceiptsRuleId: t.procedure
    .input(z.object({ rule_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsFaxReceiptsRuleId: t.procedure
    .input(
      z.object({
        rule_id: z.number(),
        action: z.string().meta({ description: 'Action.' }).exactOptional(),
        action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
        enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
        match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }).exactOptional(),
        rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsFaxReceiptsRuleId: t.procedure
    .input(z.object({ rule_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsInbound: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsInboundInboundRuleId: t.procedure
    .input(z.object({ inbound_rule_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsInboundInboundRuleId: t.procedure
    .input(
      z.object({
        inbound_rule_id: z.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsInboundInboundRuleId: t.procedure
    .input(z.object({ inbound_rule_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsSmsReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(z.object({ receipt_rule_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(
      z.object({
        receipt_rule_id: z.number(),
        action: z.string().meta({ description: 'Action.' }),
        action_address: z.string().meta({ description: 'Action Address.' }),
        enabled: z.number().meta({ description: 'Enabled.' }),
        match_type: z
          .number()
          .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
        rule_name: z.string().meta({ description: 'Rule Name.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsSmsReceiptsReceiptRuleId: t.procedure
    .input(z.object({ receipt_rule_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationsVoiceReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(z.object({ receipt_rule_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(
      z.object({
        receipt_rule_id: z.number(),
        action: z.string().meta({ description: 'Action.' }),
        action_address: z.string().meta({ description: 'Action Address.' }),
        enabled: z.number().meta({ description: 'Enabled.' }),
        match_type: z
          .number()
          .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
        rule_name: z.string().meta({ description: 'Rule Name.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsVoiceReceiptsReceiptRuleId: t.procedure
    .input(z.object({ receipt_rule_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
