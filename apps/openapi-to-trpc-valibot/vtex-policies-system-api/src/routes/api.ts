import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  StatementGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPolicyEngineEvaluate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPolicyEnginePolicies: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPolicyEnginePoliciesId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPolicyEnginePoliciesId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPolicyEnginePoliciesId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPolicyEnginePoliciesId: t.procedure
    .input(v.object({ id: v.optional(v.string(), 'pa_test_001') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
