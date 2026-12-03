import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttemptErrorCodesSchema,
  IssueCountSchema,
  IssueSchema,
  IssueWithDataPaginatedResultSchema,
  IssueWithDataSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const issuesRouter = t.router({
  getIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
            ]).annotate({ description: 'Filter by Issue IDs' }),
          ),
          issue_trigger_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'Issue trigger ID',
                jsonSchemaExamples: ['it_BXKv5OdJXCiVwkPhGy'],
              }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description: 'Issue trigger ID',
                  jsonSchemaExamples: ['it_BXKv5OdJXCiVwkPhGy'],
                }),
              ),
            ]).annotate({ description: 'Filter by Issue trigger IDs' }),
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['delivery', 'transformation', 'backpressure']).annotate({
                description: 'Issue type',
                jsonSchemaExamples: ['delivery'],
              }),
              Schema.Array(
                Schema.Literals(['delivery', 'transformation', 'backpressure']).annotate({
                  description: 'Issue type',
                  jsonSchemaExamples: ['delivery'],
                }),
              ),
            ]).annotate({ description: 'Filter by Issue types' }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']).annotate({
                description: 'Issue status',
                jsonSchemaExamples: ['OPENED'],
              }),
              Schema.Array(
                Schema.Literals(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']).annotate({
                  description: 'Issue status',
                  jsonSchemaExamples: ['OPENED'],
                }),
              ),
            ]).annotate({ description: 'Filter by Issue statuses' }),
          ),
          merged_with: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Issue ID',
                jsonSchemaExamples: ['iss_AXKv3OdJXCiKlkPhDz'],
              }),
              Schema.Array(
                Schema.String.annotate({
                  description: 'Issue ID',
                  jsonSchemaExamples: ['iss_AXKv3OdJXCiKlkPhDz'],
                }),
              ),
            ]).annotate({ description: 'Filter by Merged Issue IDs' }),
          ),
          aggregation_keys: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                webhook_id: Schema.optionalKey(
                  Schema.Union([Schema.String, Schema.Array(Schema.String)]),
                ),
                response_status: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                    Schema.Array(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                  ]),
                ),
                error_code: Schema.optionalKey(
                  Schema.Union([AttemptErrorCodesSchema, Schema.Array(AttemptErrorCodesSchema)]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['webhook_id', 'response_status', 'error_code'].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Filter by aggregation keys' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by created dates' }),
          ),
          first_seen_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by first seen dates' }),
          ),
          last_seen_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by last seen dates' }),
          ),
          dismissed_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by dismissed dates' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'created_at',
                'first_seen_at',
                'last_seen_at',
                'opened_at',
                'status',
              ]),
              Schema.Array(
                Schema.Literals([
                  'created_at',
                  'first_seen_at',
                  'last_seen_at',
                  'opened_at',
                  'status',
                ]),
              ).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Array(Schema.Literals(['asc', 'desc'])).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueWithDataPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
            ]).annotate({ description: 'Filter by Issue IDs' }),
          ),
          issue_trigger_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'Issue trigger ID',
                jsonSchemaExamples: ['it_BXKv5OdJXCiVwkPhGy'],
              }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description: 'Issue trigger ID',
                  jsonSchemaExamples: ['it_BXKv5OdJXCiVwkPhGy'],
                }),
              ),
            ]).annotate({ description: 'Filter by Issue trigger IDs' }),
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['delivery', 'transformation', 'backpressure']).annotate({
                description: 'Issue type',
                jsonSchemaExamples: ['delivery'],
              }),
              Schema.Array(
                Schema.Literals(['delivery', 'transformation', 'backpressure']).annotate({
                  description: 'Issue type',
                  jsonSchemaExamples: ['delivery'],
                }),
              ),
            ]).annotate({ description: 'Filter by Issue types' }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']).annotate({
                description: 'Issue status',
                jsonSchemaExamples: ['OPENED'],
              }),
              Schema.Array(
                Schema.Literals(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']).annotate({
                  description: 'Issue status',
                  jsonSchemaExamples: ['OPENED'],
                }),
              ),
            ]).annotate({ description: 'Filter by Issue statuses' }),
          ),
          merged_with: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Issue ID',
                jsonSchemaExamples: ['iss_AXKv3OdJXCiKlkPhDz'],
              }),
              Schema.Array(
                Schema.String.annotate({
                  description: 'Issue ID',
                  jsonSchemaExamples: ['iss_AXKv3OdJXCiKlkPhDz'],
                }),
              ),
            ]).annotate({ description: 'Filter by Merged Issue IDs' }),
          ),
          aggregation_keys: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                webhook_id: Schema.optionalKey(
                  Schema.Union([Schema.String, Schema.Array(Schema.String)]),
                ),
                response_status: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                    Schema.Array(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                  ]),
                ),
                error_code: Schema.optionalKey(
                  Schema.Union([AttemptErrorCodesSchema, Schema.Array(AttemptErrorCodesSchema)]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['webhook_id', 'response_status', 'error_code'].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Filter by aggregation keys' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by created dates' }),
          ),
          first_seen_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by first seen dates' }),
          ),
          last_seen_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by last seen dates' }),
          ),
          dismissed_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by dismissed dates' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'created_at',
                'first_seen_at',
                'last_seen_at',
                'opened_at',
                'status',
              ]),
              Schema.Array(
                Schema.Literals([
                  'created_at',
                  'first_seen_at',
                  'last_seen_at',
                  'opened_at',
                  'status',
                ]),
              ).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Array(Schema.Literals(['asc', 'desc'])).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueWithDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Issue ID' }),
          status: Schema.Literals(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']).annotate({
            description: 'New status',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
