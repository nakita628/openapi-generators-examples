import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  StatementGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPolicyEngineEvaluate: t.procedure
    .input(Schema.toStandardSchemaV1(EvaluatePolicyRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(PolicyActionGetResponseSchema).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Array(PolicyGetResponseSchema).annotate({
          jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('pa_test_001'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(PolicyGetResponseSchema).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('pa_test_001'))),
          description: Schema.String.annotate({
            description:
              'Policy description. This description is only for internal use of identification',
          }),
          name: Schema.String.annotate({ description: 'Policy Name' }),
          statements: Schema.Array(StatementGetResponseSchema).annotate({
            description: 'Requirements to the Policy be applied',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPolicyEnginePoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('pa_test_001'))),
          description: Schema.String.annotate({
            description:
              'Policy description. This description is only for internal use of identification',
          }),
          name: Schema.String.annotate({ description: 'Policy Name' }),
          statements: Schema.Array(StatementGetResponseSchema).annotate({
            description: 'Requirements to the Policy be applied',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPolicyEnginePoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('pa_test_001'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
