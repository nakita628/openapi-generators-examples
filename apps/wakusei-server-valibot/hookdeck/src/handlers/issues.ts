import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttemptErrorCodesSchema,
  IssueCountSchema,
  IssueSchema,
  IssueWithDataPaginatedResultSchema,
  IssueWithDataSchema,
  OperatorsSchema,
} from '../components'

export const getIssues = os
  .route({
    method: 'GET',
    path: '/issues',
    tags: ['Issues'],
    summary: 'Get issues',
    successDescription: 'List of issues',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue IDs'),
        ),
      ),
      issue_trigger_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('Issue trigger ID'),
              v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('Issue trigger ID'),
                  v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue trigger IDs'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.picklist(['delivery', 'transformation', 'backpressure']),
              v.description('Issue type'),
              v.metadata({ examples: ['delivery'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['delivery', 'transformation', 'backpressure']),
                  v.description('Issue type'),
                  v.metadata({ examples: ['delivery'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue types'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
              v.description('Issue status'),
              v.metadata({ examples: ['OPENED'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                  v.description('Issue status'),
                  v.metadata({ examples: ['OPENED'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue statuses'),
        ),
      ),
      merged_with: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.description('Issue ID'),
              v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Issue ID'),
                  v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Merged Issue IDs'),
        ),
      ),
      aggregation_keys: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              webhook_id: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              response_status: v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({
                    type: 'number',
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({
                        type: 'number',
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  ),
                ),
              ]),
              error_code: v.union([
                AttemptErrorCodesSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AttemptErrorCodesSchema),
                ),
              ]),
            }),
          ),
          v.description('Filter by aggregation keys'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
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
      ),
      first_seen_at: v.optional(
        v.pipe(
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
      ),
      last_seen_at: v.optional(
        v.pipe(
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
      ),
      dismissed_at: v.optional(
        v.pipe(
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
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
              ),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
    }),
  )
  .output(IssueWithDataPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssuesCount = os
  .route({
    method: 'GET',
    path: '/issues/count',
    tags: ['Issues'],
    summary: 'Get the number of issues',
    successDescription: 'Issue count',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue IDs'),
        ),
      ),
      issue_trigger_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('Issue trigger ID'),
              v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('Issue trigger ID'),
                  v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue trigger IDs'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.picklist(['delivery', 'transformation', 'backpressure']),
              v.description('Issue type'),
              v.metadata({ examples: ['delivery'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['delivery', 'transformation', 'backpressure']),
                  v.description('Issue type'),
                  v.metadata({ examples: ['delivery'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue types'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
              v.description('Issue status'),
              v.metadata({ examples: ['OPENED'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                  v.description('Issue status'),
                  v.metadata({ examples: ['OPENED'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Issue statuses'),
        ),
      ),
      merged_with: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.description('Issue ID'),
              v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Issue ID'),
                  v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                ),
              ),
            ),
          ]),
          v.description('Filter by Merged Issue IDs'),
        ),
      ),
      aggregation_keys: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              webhook_id: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              response_status: v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({
                    type: 'number',
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({
                        type: 'number',
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  ),
                ),
              ]),
              error_code: v.union([
                AttemptErrorCodesSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AttemptErrorCodesSchema),
                ),
              ]),
            }),
          ),
          v.description('Filter by aggregation keys'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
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
      ),
      first_seen_at: v.optional(
        v.pipe(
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
      ),
      last_seen_at: v.optional(
        v.pipe(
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
      ),
      dismissed_at: v.optional(
        v.pipe(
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
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
              ),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
    }),
  )
  .output(IssueCountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssuesId = os
  .route({
    method: 'GET',
    path: '/issues/{id}',
    tags: ['Issues'],
    summary: 'Get a single issue',
    successDescription: 'A single issue',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Issue ID')) }))
  .output(IssueWithDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssuesId = os
  .route({
    method: 'PUT',
    path: '/issues/{id}',
    tags: ['Issues'],
    summary: 'Update issue',
    successDescription: 'Updated issue',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssuesId = os
  .route({
    method: 'DELETE',
    path: '/issues/{id}',
    tags: ['Issues'],
    summary: 'Dismiss an issue',
    successDescription: 'Dismissed issue',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Issue ID')) }))
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
