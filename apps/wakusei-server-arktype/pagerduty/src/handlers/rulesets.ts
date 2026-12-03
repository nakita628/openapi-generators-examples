import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ 'rulesets?': type(RulesetSchema).array() })))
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
  .input(type({ ruleset: type(RulesetSchema).and(type({ name: 'unknown' })) }))
  .output(type({ 'ruleset?': RulesetSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'ruleset?': RulesetSchema }))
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
  .input(type({ id: type('string'), ruleset: RulesetSchema }))
  .output(type({ 'ruleset?': RulesetSchema }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(
      type({
        'rules?': type(EventRuleSchema)
          .array()
          .describe('The paginated list of rules of the Ruleset.'),
      }),
    ),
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
  .input(type({ id: type('string'), rule: EventRuleSchema }))
  .output(type({ 'rule?': EventRuleSchema }))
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
  .input(type({ id: type('string'), rule_id: type('string') }))
  .output(type({ 'rule?': EventRuleSchema }))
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
  .input(type({ id: type('string'), rule_id: type('string'), 'rule?': EventRuleSchema }))
  .output(type({ 'rule?': EventRuleSchema }))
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
  .input(type({ id: type('string'), rule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
