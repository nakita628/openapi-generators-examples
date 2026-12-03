import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BusinessRulesetRuleSchema, BusinessRulesetSchema } from '../components'

const t = initTRPC.create()

export const businessRulesetsRouter = t.router({
  getBusinessRulesetsBusinessRulesetId: t.procedure
    .input(z.object({ 'business-ruleset-id': z.string() }))
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetId: t.procedure
    .input(z.object({ 'business-ruleset-id': z.string() }))
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdRemoveRules: t.procedure
    .input(z.object({ 'business-ruleset-id': z.string() }))
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDelete: t.procedure
    .input(z.object({ 'business-ruleset-id': z.string() }))
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDeactivate: t.procedure
    .input(z.object({ 'business-ruleset-id': z.string() }))
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesetsBusinessRulesetIdRules: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        active: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['true'], deprecated: false })
          .exactOptional(),
        'business-ruleset-id': z.string(),
      }),
    )
    .output(
      z
        .object({
          business_ruleset_rule: BusinessRulesetRuleSchema.meta({
            description:
              "The membership of one rule in the ruleset. It carries `rule_id`, the identifier of the [business rule](/docs/api/business_rules), and `priority`, the number that fixes the position of that rule in the ruleset's evaluation order. Priorities are unique within a ruleset.\n\nThe definition of the rule is not included. Use `rule_id` with [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) to read its expression and actions.\n",
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesets: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        active: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['true'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  business_ruleset: BusinessRulesetSchema.meta({
                    description: 'Resource object representing business_ruleset',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesets: t.procedure
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdActivate: t.procedure
    .input(z.object({ 'business-ruleset-id': z.string() }))
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdAddRules: t.procedure
    .input(z.object({ 'business-ruleset-id': z.string() }))
    .output(
      z
        .object({
          business_ruleset: BusinessRulesetSchema.meta({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
