import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue IDs'),
          ),
          issue_trigger_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description('Issue trigger ID'),
                v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('Issue trigger ID'),
                  v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue trigger IDs'),
          ),
          type: v.pipe(
            v.union([
              v.pipe(
                v.picklist(['delivery', 'transformation', 'backpressure']),
                v.description('Issue type'),
                v.metadata({ examples: ['delivery'] }),
              ),
              v.array(
                v.pipe(
                  v.picklist(['delivery', 'transformation', 'backpressure']),
                  v.description('Issue type'),
                  v.metadata({ examples: ['delivery'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue types'),
          ),
          status: v.pipe(
            v.union([
              v.pipe(
                v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                v.description('Issue status'),
                v.metadata({ examples: ['OPENED'] }),
              ),
              v.array(
                v.pipe(
                  v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                  v.description('Issue status'),
                  v.metadata({ examples: ['OPENED'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue statuses'),
          ),
          merged_with: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.description('Issue ID'),
                v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Issue ID'),
                  v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                ),
              ),
            ]),
            v.description('Filter by Merged Issue IDs'),
          ),
          aggregation_keys: v.pipe(
            v.partial(
              v.strictObject({
                webhook_id: v.union([v.string(), v.array(v.string())]),
                response_status: v.union([
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.array(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  ),
                ]),
                error_code: v.union([AttemptErrorCodesSchema, v.array(AttemptErrorCodesSchema)]),
              }),
            ),
            v.description('Filter by aggregation keys'),
          ),
          created_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by created dates'),
          ),
          first_seen_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by first seen dates'),
          ),
          last_seen_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by last seen dates'),
          ),
          dismissed_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by dismissed dates'),
          ),
          order_by: v.pipe(
            v.union([
              v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
              v.pipe(
                v.array(
                  v.picklist([
                    'created_at',
                    'first_seen_at',
                    'last_seen_at',
                    'opened_at',
                    'status',
                  ]),
                ),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    )
    .output(IssueWithDataPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesCount: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue IDs'),
          ),
          issue_trigger_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description('Issue trigger ID'),
                v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('Issue trigger ID'),
                  v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue trigger IDs'),
          ),
          type: v.pipe(
            v.union([
              v.pipe(
                v.picklist(['delivery', 'transformation', 'backpressure']),
                v.description('Issue type'),
                v.metadata({ examples: ['delivery'] }),
              ),
              v.array(
                v.pipe(
                  v.picklist(['delivery', 'transformation', 'backpressure']),
                  v.description('Issue type'),
                  v.metadata({ examples: ['delivery'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue types'),
          ),
          status: v.pipe(
            v.union([
              v.pipe(
                v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                v.description('Issue status'),
                v.metadata({ examples: ['OPENED'] }),
              ),
              v.array(
                v.pipe(
                  v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                  v.description('Issue status'),
                  v.metadata({ examples: ['OPENED'] }),
                ),
              ),
            ]),
            v.description('Filter by Issue statuses'),
          ),
          merged_with: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.description('Issue ID'),
                v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Issue ID'),
                  v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                ),
              ),
            ]),
            v.description('Filter by Merged Issue IDs'),
          ),
          aggregation_keys: v.pipe(
            v.partial(
              v.strictObject({
                webhook_id: v.union([v.string(), v.array(v.string())]),
                response_status: v.union([
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.array(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  ),
                ]),
                error_code: v.union([AttemptErrorCodesSchema, v.array(AttemptErrorCodesSchema)]),
              }),
            ),
            v.description('Filter by aggregation keys'),
          ),
          created_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by created dates'),
          ),
          first_seen_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by first seen dates'),
          ),
          last_seen_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by last seen dates'),
          ),
          dismissed_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by dismissed dates'),
          ),
          order_by: v.pipe(
            v.union([
              v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
              v.pipe(
                v.array(
                  v.picklist([
                    'created_at',
                    'first_seen_at',
                    'last_seen_at',
                    'opened_at',
                    'status',
                  ]),
                ),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    )
    .output(IssueCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssuesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue ID')) }))
    .output(IssueWithDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssuesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Issue ID')),
        status: v.pipe(
          v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
          v.description('New status'),
        ),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssuesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue ID')) }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
