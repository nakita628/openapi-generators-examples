import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  StatementGetResponseSchema,
} from '../components'

export const postApiPolicyEngineEvaluate = os
  .route({
    method: 'POST',
    path: '/api/policy-engine/evaluate',
    tags: ['Policy'],
    summary: 'Evaluate Policies',
    description:
      'This endpoint consults all policies and checks the ones that satisfy the request body’s conditions.',
  })
  .input(EvaluatePolicyRequestSchema)
  .output(
    z
      .array(PolicyActionGetResponseSchema)
      .meta({
        examples: [
          [
            {
              id: 'SendSlackMessage',
              metadata: {
                alertDescription:
                  'Avoid selling products from Berenice with a discount greater than 70%.',
                channel: 'C01NJFF35R6',
                relatedUsers: ['URUNDC2NB'],
              },
            },
          ],
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPolicyEnginePolicies = os
  .route({
    method: 'GET',
    path: '/api/policy-engine/policies',
    tags: ['Policy'],
    summary: 'Get Policy List',
    description:
      'Retrieves a list of all policies in the account and general information of each policy.',
  })
  .output(
    z.array(PolicyGetResponseSchema).meta({
      examples: [
        [
          {
            description: 'TesteMarcosPromotionsAlert',
            id: 'pa_test_001',
            name: 'TestAlarmBerenice',
            statements: [
              {
                actions: [
                  {
                    id: 'SendSlackMessage',
                    metadata: {
                      alertDescription:
                        'Avoid selling products from Berenice with a discount greater than 70%.',
                      channel: 'C01NJFF35R6',
                      relatedUsers: ['URUNDC2NB'],
                    },
                  },
                ],
                condition: {
                  conditions: [
                    {
                      conditions: [],
                      key: 'brandId',
                      operation: 'stringEquals',
                      values: ['2000001'],
                    },
                    {
                      conditions: [],
                      key: 'discountPercentage',
                      operation: 'numericGreaterThan',
                      values: ['70.00'],
                    },
                  ],
                  operation: 'and',
                },
                effect: 'Allow',
                resource:
                  'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
              },
            ],
          },
        ],
      ],
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPolicyEnginePoliciesId = os
  .route({
    method: 'GET',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Get Policy by ID',
    description: 'Retrieves general information of a policy by its ID.',
  })
  .input(z.object({ id: z.string().default('pa_test_001') }))
  .output(
    z.array(PolicyGetResponseSchema).meta({
      examples: [
        [
          {
            description: 'TesteMarcosPromotionsAlert',
            id: 'pa_test_001',
            name: 'TestAlarmBerenice',
            statements: [
              {
                actions: [
                  {
                    id: 'SendSlackMessage',
                    metadata: {
                      alertDescription:
                        'Avoid selling products from Berenice with a discount greater than 70%.',
                      channel: 'C01NJFF35R6',
                      relatedUsers: ['URUNDC2NB'],
                    },
                  },
                ],
                condition: {
                  conditions: [
                    {
                      conditions: [],
                      key: 'brandId',
                      operation: 'stringEquals',
                      values: ['2000001'],
                    },
                    {
                      conditions: [],
                      key: 'discountPercentage',
                      operation: 'numericGreaterThan',
                      values: ['70.00'],
                    },
                  ],
                  operation: 'and',
                },
                effect: 'Allow',
                resource:
                  'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
              },
            ],
          },
        ],
      ],
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPolicyEnginePoliciesId = os
  .route({
    method: 'POST',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Create Policy',
    description: 'Creates a new policy from scratch.',
  })
  .input(
    z.object({
      id: z.string().default('pa_test_001'),
      description: z
        .string()
        .meta({
          description:
            'Policy description. This description is only for internal use of identification',
        }),
      name: z.string().meta({ description: 'Policy Name' }),
      statements: z
        .array(StatementGetResponseSchema)
        .meta({ description: 'Requirements to the Policy be applied' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPolicyEnginePoliciesId = os
  .route({
    method: 'PUT',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Update Policy',
    description: 'Updates an existing policy at your account.',
  })
  .input(
    z.object({
      id: z.string().default('pa_test_001'),
      description: z
        .string()
        .meta({
          description:
            'Policy description. This description is only for internal use of identification',
        }),
      name: z.string().meta({ description: 'Policy Name' }),
      statements: z
        .array(StatementGetResponseSchema)
        .meta({ description: 'Requirements to the Policy be applied' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPolicyEnginePoliciesId = os
  .route({
    method: 'DELETE',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Delete Policy by ID',
    description: 'Deletes a specific policy of the account by its ID.',
    successDescription: '200 OK',
  })
  .input(z.object({ id: z.string().default('pa_test_001') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
