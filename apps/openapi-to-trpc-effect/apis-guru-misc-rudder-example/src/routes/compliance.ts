import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          precision: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getGlobalCompliance').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            globalCompliance: Schema.Struct({
              compliance: Schema.Number.annotate({
                description: 'Global compliance level (`-1` when no policies are defined)',
                jsonSchemaExamples: [57],
              }),
              complianceDetails: Schema.optionalKey(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [1.32] }),
                  ),
                  noReport: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [36.18] }),
                  ),
                  successAlreadyOK: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [48.68] }),
                  ),
                  successNotApplicable: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [5.92] }),
                  ),
                  successRepaired: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedMissingComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                }),
              ),
            }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
            jsonSchemaExamples: ['success'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getNodesCompliance').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            nodes: Schema.Array(
              Schema.Struct({
                compliance: Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
                complianceDetails: Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [1.32] }),
                  ),
                  noReport: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [36.18] }),
                  ),
                  successAlreadyOK: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [48.68] }),
                  ),
                  successNotApplicable: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [5.92] }),
                  ),
                  successRepaired: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedMissingComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                }),
                id: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'id of the node',
                  jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
                mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
              }),
            ),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
            jsonSchemaExamples: ['success'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getNodeCompliance').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            nodes: Schema.Array(
              Schema.Struct({
                compliance: Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
                complianceDetails: Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [1.32] }),
                  ),
                  noReport: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [36.18] }),
                  ),
                  successAlreadyOK: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [48.68] }),
                  ),
                  successNotApplicable: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [5.92] }),
                  ),
                  successRepaired: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedMissingComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                }),
                id: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'id of the node',
                  jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
                mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
              }),
            ),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
            jsonSchemaExamples: ['success'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getRulesCompliance').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            rules: Schema.Array(
              Schema.Struct({
                compliance: Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
                complianceDetails: Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [1.32] }),
                  ),
                  noReport: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [36.18] }),
                  ),
                  successAlreadyOK: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [48.68] }),
                  ),
                  successNotApplicable: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [5.92] }),
                  ),
                  successRepaired: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedMissingComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                }),
                id: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'id of the rule',
                  jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
                mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
              }),
            ),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
            jsonSchemaExamples: ['success'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [4] }),
          precision: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
            .annotate({ jsonSchemaExamples: [0] }),
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getRuleCompliance').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            rules: Schema.Array(
              Schema.Struct({
                compliance: Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
                complianceDetails: Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [1.32] }),
                  ),
                  noReport: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [36.18] }),
                  ),
                  successAlreadyOK: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [48.68] }),
                  ),
                  successNotApplicable: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [5.92] }),
                  ),
                  successRepaired: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedMissingComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({ jsonSchemaExamples: [2.63] }),
                  ),
                }),
                id: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'id of the rule',
                  jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
                mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
              }),
            ),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
            jsonSchemaExamples: ['success'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
