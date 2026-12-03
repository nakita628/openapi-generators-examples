import { os } from '@orpc/server'
import * as v from 'valibot'
import { EventRuleSchema, PaginationSchema, RulesetSchema } from '../components'

export const getRulesets = os
  .route({
    method: 'GET',
    path: '/rulesets',
    tags: ['Rulesets'],
    summary: 'List Rulesets',
    description:
      'List all Rulesets\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
    successDescription: 'A paginated array of Ruleset objects.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([PaginationSchema, v.partial(v.object({ rulesets: v.array(RulesetSchema) }))]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesets = os
  .route({
    method: 'POST',
    path: '/rulesets',
    tags: ['Rulesets'],
    summary: 'Create a Ruleset',
    description:
      'Create a new Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
    successStatus: 201,
    successDescription: 'The Ruleset that was created.',
  })
  .input(
    v.object({
      ruleset: v.intersect([
        RulesetSchema,
        v.pipe(
          v.looseObject({}),
          v.check((input) => ['name'].every((key) => key in input)),
        ),
      ]),
    }),
  )
  .output(v.partial(v.object({ ruleset: RulesetSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesetsId = os
  .route({
    method: 'GET',
    path: '/rulesets/{id}',
    tags: ['Rulesets'],
    summary: 'Get a Ruleset',
    description:
      'Get a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
    successDescription: 'The Ruleset object.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ ruleset: RulesetSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesetsId = os
  .route({
    method: 'PUT',
    path: '/rulesets/{id}',
    tags: ['Rulesets'],
    summary: 'Update a Ruleset',
    description:
      'Update a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
    successDescription: 'The Ruleset that was updated.',
  })
  .input(v.object({ id: v.string(), ruleset: RulesetSchema }))
  .output(v.partial(v.object({ ruleset: RulesetSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesetsId = os
  .route({
    method: 'DELETE',
    path: '/rulesets/{id}',
    tags: ['Rulesets'],
    summary: 'Delete a Ruleset',
    description:
      'Delete a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
    successStatus: 204,
    successDescription: 'The Ruleset was deleted successfully.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesetsIdRules = os
  .route({
    method: 'GET',
    path: '/rulesets/{id}/rules',
    tags: ['Rulesets'],
    summary: 'List Event Rules',
    description:
      "List all Event Rules on a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
    successDescription: 'A paginated array of Event Rule objects.',
  })
  .input(
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          rules: v.pipe(
            v.array(EventRuleSchema),
            v.description('The paginated list of rules of the Ruleset.'),
          ),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesetsIdRules = os
  .route({
    method: 'POST',
    path: '/rulesets/{id}/rules',
    tags: ['Rulesets'],
    summary: 'Create an Event Rule',
    description:
      "Create a new Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
    successStatus: 201,
    successDescription: 'The Event Rule that was created.',
  })
  .input(v.object({ id: v.string(), rule: EventRuleSchema }))
  .output(v.partial(v.object({ rule: EventRuleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesetsIdRulesRuleId = os
  .route({
    method: 'GET',
    path: '/rulesets/{id}/rules/{rule_id}',
    tags: ['Rulesets'],
    summary: 'Get an Event Rule',
    description:
      "Get an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
    successDescription: 'The Event Rule object.',
  })
  .input(v.object({ id: v.string(), rule_id: v.string() }))
  .output(v.partial(v.object({ rule: EventRuleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesetsIdRulesRuleId = os
  .route({
    method: 'PUT',
    path: '/rulesets/{id}/rules/{rule_id}',
    tags: ['Rulesets'],
    summary: 'Update an Event Rule',
    description:
      "Update an Event Rule. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
    successDescription: 'The Event Rule that was updated.',
  })
  .input(v.object({ id: v.string(), rule_id: v.string(), rule: v.optional(EventRuleSchema) }))
  .output(v.partial(v.object({ rule: EventRuleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesetsIdRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/rulesets/{id}/rules/{rule_id}',
    tags: ['Rulesets'],
    summary: 'Delete an Event Rule',
    description:
      'Delete an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
    successStatus: 204,
    successDescription: 'The Event Rule was deleted successfully.',
  })
  .input(v.object({ id: v.string(), rule_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
