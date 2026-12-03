import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCompliance = os
  .route({
    method: 'GET',
    path: '/compliance',
    tags: ['Compliance'],
    summary: 'Global compliance',
    description: 'Get current global compliance of a Rudder server',
    successDescription: 'Success',
  })
  .input(
    type({
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      action: type("'getGlobalCompliance'").describe('The id of the action'),
      data: type({
        globalCompliance: type({
          compliance: type('number').describe(
            'Global compliance level (`-1` when no policies are defined)',
          ),
          'complianceDetails?': type({
            'error?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'noReport?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'successAlreadyOK?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'successNotApplicable?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'successRepaired?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'unexpectedMissingComponent?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'unexpectedUnknownComponent?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComplianceNodes = os
  .route({
    method: 'GET',
    path: '/compliance/nodes',
    tags: ['Compliance'],
    summary: 'Compliance details for all nodes',
    description: 'Get current compliance of all the nodes of a Rudder server',
    successDescription: 'Success',
  })
  .input(
    type({
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      action: type("'getNodesCompliance'").describe('The id of the action'),
      data: type({
        nodes: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the node'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComplianceNodesNodeId = os
  .route({
    method: 'GET',
    path: '/compliance/nodes/{nodeId}',
    tags: ['Compliance'],
    summary: 'Compliance details by node',
    description: 'Get current compliance of a node of a Rudder server',
    successDescription: 'Success',
  })
  .input(
    type({
      nodeId: type('string'),
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      action: type("'getNodeCompliance'").describe('The id of the action'),
      data: type({
        nodes: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the node'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComplianceRules = os
  .route({
    method: 'GET',
    path: '/compliance/rules',
    tags: ['Compliance'],
    summary: 'Compliance details for all rules',
    description: 'Get current compliance of all the rules of a Rudder server',
    successDescription: 'Success',
  })
  .input(
    type({
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      action: type("'getRulesCompliance'").describe('The id of the action'),
      data: type({
        rules: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the rule'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComplianceRulesRuleId = os
  .route({
    method: 'GET',
    path: '/compliance/rules/{ruleId}',
    tags: ['Compliance'],
    summary: 'Compliance details by rule',
    description: 'Get current compliance of a rule of a Rudder server',
    successDescription: 'Success',
  })
  .input(
    type({
      ruleId: type('string.uuid'),
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      action: type("'getRuleCompliance'").describe('The id of the action'),
      data: type({
        rules: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the rule'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
