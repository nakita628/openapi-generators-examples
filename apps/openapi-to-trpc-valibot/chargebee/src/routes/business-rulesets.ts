import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BusinessRulesetRuleSchema, BusinessRulesetSchema } from '../components'

const t = initTRPC.create()

export const businessRulesetsRouter = t.router({
  getBusinessRulesetsBusinessRulesetId: t.procedure
    .input(v.object({ 'business-ruleset-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetId: t.procedure
    .input(v.object({ 'business-ruleset-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdRemoveRules: t.procedure
    .input(v.object({ 'business-ruleset-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDelete: t.procedure
    .input(v.object({ 'business-ruleset-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDeactivate: t.procedure
    .input(v.object({ 'business-ruleset-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesetsBusinessRulesetIdRules: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['true'], deprecated: false }),
          ),
        ),
        'business-ruleset-id': v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          business_ruleset_rule: v.pipe(
            BusinessRulesetRuleSchema,
            v.description(
              "The membership of one rule in the ruleset. It carries `rule_id`, the identifier of the [business rule](/docs/api/business_rules), and `priority`, the number that fixes the position of that rule in the ruleset's evaluation order. Priorities are unique within a ruleset.\n\nThe definition of the rule is not included. Use `rule_id` with [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) to read its expression and actions.\n",
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesets: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        active: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['true'], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  business_ruleset: v.pipe(
                    BusinessRulesetSchema,
                    v.description('Resource object representing business_ruleset'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesets: t.procedure
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdActivate: t.procedure
    .input(v.object({ 'business-ruleset-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdAddRules: t.procedure
    .input(v.object({ 'business-ruleset-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          business_ruleset: v.pipe(
            BusinessRulesetSchema,
            v.description(
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
