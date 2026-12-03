import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  StatementGetResponseSchema,
} from './components'

export const contract = {
  postApiPolicyEngineEvaluate: oc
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
      v.pipe(
        v.array(PolicyActionGetResponseSchema),
        v.metadata({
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
      ),
    ),
  getApiPolicyEnginePolicies: oc
    .route({
      method: 'GET',
      path: '/api/policy-engine/policies',
      tags: ['Policy'],
      summary: 'Get Policy List',
      description:
        'Retrieves a list of all policies in the account and general information of each policy.',
    })
    .output(
      v.pipe(
        v.array(PolicyGetResponseSchema),
        v.metadata({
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
      ),
    ),
  getApiPolicyEnginePoliciesId: oc
    .route({
      method: 'GET',
      path: '/api/policy-engine/policies/{id}',
      tags: ['Policy'],
      summary: 'Get Policy by ID',
      description: 'Retrieves general information of a policy by its ID.',
    })
    .input(v.object({ id: v.optional(v.string(), 'pa_test_001') }))
    .output(
      v.pipe(
        v.array(PolicyGetResponseSchema),
        v.metadata({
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
      ),
    ),
  postApiPolicyEnginePoliciesId: oc
    .route({
      method: 'POST',
      path: '/api/policy-engine/policies/{id}',
      tags: ['Policy'],
      summary: 'Create Policy',
      description: 'Creates a new policy from scratch.',
    })
    .input(
      v.object({
        id: v.optional(v.string(), 'pa_test_001'),
        description: v.pipe(
          v.string(),
          v.description(
            'Policy description. This description is only for internal use of identification',
          ),
        ),
        name: v.pipe(v.string(), v.description('Policy Name')),
        statements: v.pipe(
          v.array(StatementGetResponseSchema),
          v.description('Requirements to the Policy be applied'),
        ),
      }),
    ),
  putApiPolicyEnginePoliciesId: oc
    .route({
      method: 'PUT',
      path: '/api/policy-engine/policies/{id}',
      tags: ['Policy'],
      summary: 'Update Policy',
      description: 'Updates an existing policy at your account.',
    })
    .input(
      v.object({
        id: v.optional(v.string(), 'pa_test_001'),
        description: v.pipe(
          v.string(),
          v.description(
            'Policy description. This description is only for internal use of identification',
          ),
        ),
        name: v.pipe(v.string(), v.description('Policy Name')),
        statements: v.pipe(
          v.array(StatementGetResponseSchema),
          v.description('Requirements to the Policy be applied'),
        ),
      }),
    ),
  deleteApiPolicyEnginePoliciesId: oc
    .route({
      method: 'DELETE',
      path: '/api/policy-engine/policies/{id}',
      tags: ['Policy'],
      summary: 'Delete Policy by ID',
      description: 'Deletes a specific policy of the account by its ID.',
      successDescription: '200 OK',
    })
    .input(v.object({ id: v.optional(v.string(), 'pa_test_001') })),
}
