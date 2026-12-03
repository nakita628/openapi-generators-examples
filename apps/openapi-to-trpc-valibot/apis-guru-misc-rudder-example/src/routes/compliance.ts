import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(
      v.object({
        precision: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 2),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getGlobalCompliance'), v.description('The id of the action')),
        data: v.object({
          globalCompliance: v.object({
            compliance: v.pipe(
              v.number(),
              v.description('Global compliance level (`-1` when no policies are defined)'),
              v.metadata({ examples: [57] }),
            ),
            complianceDetails: v.optional(
              v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
            ),
          }),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodes: t.procedure
    .input(
      v.object({
        level: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.metadata({ examples: [4] }),
        ),
        precision: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 2),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getNodesCompliance'), v.description('The id of the action')),
        data: v.object({
          nodes: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the node'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodesNodeId: t.procedure
    .input(
      v.object({
        level: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.metadata({ examples: [4] }),
        ),
        precision: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 2),
          v.metadata({ examples: [0] }),
        ),
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getNodeCompliance'), v.description('The id of the action')),
        data: v.object({
          nodes: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the node'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRules: t.procedure
    .input(
      v.object({
        level: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.metadata({ examples: [4] }),
        ),
        precision: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 2),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getRulesCompliance'), v.description('The id of the action')),
        data: v.object({
          rules: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the rule'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRulesRuleId: t.procedure
    .input(
      v.object({
        level: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.metadata({ examples: [4] }),
        ),
        precision: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 2),
          v.metadata({ examples: [0] }),
        ),
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getRuleCompliance'), v.description('The id of the action')),
        data: v.object({
          rules: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the rule'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
