import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  DialectSchema,
  FileSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  LanguageRequestSchema,
  QuerySchema,
} from '../components'

export const postQueryAst = os
  .route({
    method: 'POST',
    path: '/query/ast',
    tags: ['Query'],
    summary: 'Generate a query Abstract Syntax Tree (AST)',
    description:
      'Analyzes a Flux query and returns a complete package source [Abstract Syntax\nTree (AST)](https://docs.influxdata.com/influxdb/latest/reference/glossary/#abstract-syntax-tree-ast)\nfor the query.\n\nUse this endpoint for deep query analysis such as debugging unexpected query\nresults.\n\nA Flux query AST provides a semantic, tree-like representation with contextual\ninformation about the query. The AST illustrates how the query is distributed\ninto different components for execution.\n\n#### Limitations\n\n-  The endpoint doesn\'t validate values in the query--for example:\n\n    The following sample Flux query has correct syntax, but contains an incorrect `from()` property key:\n\n    ```js\n    from(foo: "iot_center")\n        |> range(start: -90d)\n        |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following sample JSON shows how to pass the query in the request body:\n\n    ```js\n    from(foo: "iot_center")\n    |> range(start: -90d)\n    |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following code sample shows how to pass the query as JSON in the request body:\n\n    ```json\n    { "query": "from(foo: \\"iot_center\\")\\\n                    |> range(start: -90d)\\\n                    |> filter(fn: (r) => r._measurement == \\"environment\\")"\n    }\n    ```\n\n    Passing this to `/api/v2/query/ast` will return a successful response\n    with a generated AST.\n',
    successDescription:
      'Success.\nThe response body contains an Abstract Syntax Tree (AST) of the Flux query.\n',
  })
  .input(LanguageRequestSchema)
  .output(ASTResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuerySuggestions = os
  .route({
    method: 'GET',
    path: '/query/suggestions',
    tags: ['Query'],
    summary: 'List Flux query suggestions',
    description:
      'Lists Flux query suggestions. Each suggestion contains a\n[Flux function](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\nname and parameters.\n\nUse this endpoint to retrieve a list of Flux query suggestions used in the\nInfluxDB Flux Query Builder.\n\n#### Limitations\n\n- When writing a query, avoid using `_functionName()` helper functions\nexposed by this endpoint.  Helper function names have an underscore (`_`)\nprefix and aren\'t meant to be used directly in queries--for example:\n\n  - To sort on a column and keep the top n records, use the\n    `top(n, columns=["_value"], tables=<-)` function instead of the `_sortLimit`\n    helper function. `top` uses `_sortLimit`.\n\n#### Related Guides\n\n- [List of all Flux functions](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\n',
    successDescription:
      'Success.\nThe response body contains a list of Flux query suggestions--function\nnames used in the Flux Query Builder autocomplete suggestions.\n',
  })
  .output(FluxSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuerySuggestionsName = os
  .route({
    method: 'GET',
    path: '/query/suggestions/{name}',
    tags: ['Query'],
    summary: 'Retrieve a query suggestion for a branching suggestion',
    description:
      'Retrieves a query suggestion that contains the name and parameters of the\nrequested function.\n\nUse this endpoint to pass a branching suggestion (a Flux function name) and\nretrieve the parameters of the requested function.\n\n#### Limitations\n\n- Use `/api/v2/query/suggestions/{name}` (without a trailing slash).\n`/api/v2/query/suggestions/{name}/` (note the trailing slash) results in a\nHTTP `301 Moved Permanently` status.\n\n- The function `name` must exist and must be spelled correctly.\n\n#### Related Guides\n\n- [List of all Flux functions](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\n',
    successDescription: 'Success.\nThe response body contains the function name and parameters.\n',
  })
  .input(v.object({ name: v.string() }))
  .output(FluxSuggestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryAnalyze = os
  .route({
    method: 'POST',
    path: '/query/analyze',
    tags: ['Query'],
    summary: 'Analyze a Flux query',
    description:
      'Analyzes a [Flux query](https://docs.influxdata.com/flux/v0.x/) for syntax\nerrors and returns the list of errors.\n\nIn the following sample query, `from()` is missing the property key.\n\n    ```json\n    { "query": "from(: \\"iot_center\\")\\\n                |> range(start: -90d)\\\n                |> filter(fn: (r) => r._measurement == \\"environment\\")",\n      "type": "flux"\n    }\n    ```\n\nIf you pass this in a request to the `/api/v2/analyze` endpoint,\nInfluxDB returns an `errors` list that contains an error object for the missing key.\n\n#### Limitations\n\n-  The endpoint doesn\'t validate values in the query--for example:\n\n  - The following sample query has correct syntax, but contains an incorrect `from()` property key:\n\n    ```json\n    { "query": "from(foo: \\"iot_center\\")\\\n                |> range(start: -90d)\\\n                |> filter(fn: (r) => r._measurement == \\"environment\\")",\n      "type": "flux"\n    }\n    ```\n\n    If you pass this in a request to the `/api/v2/analyze` endpoint,\n    InfluxDB returns an empty `errors` list.\n',
    successDescription:
      'Success.\nThe response body contains the list of `errors`.\nIf the query syntax is valid, the endpoint returns an empty `errors` list.\n',
  })
  .input(QuerySchema)
  .output(AnalyzeQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuery = os
  .route({
    method: 'POST',
    path: '/query',
    tags: ['Data I/O endpoints', 'Query'],
    summary: 'Query data',
    description:
      'Retrieves data from buckets.\n\nUse this endpoint to send a Flux query request and retrieve data from a bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`read` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Query with the InfluxDB API](https://docs.influxdata.com/influxdb/latest/query-data/execute-queries/influx-api/)\n- [Get started with Flux](https://docs.influxdata.com/flux/v0.x/get-started/)\n',
    successDescription: 'Success. The response body contains query results.',
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      orgID: v.optional(v.string()),
      extern: v.optional(FileSchema),
      query: v.pipe(v.string(), v.description('The query script to execute.')),
      type: v.optional(
        v.pipe(v.literal('flux'), v.description('The type of query. Must be "flux".')),
      ),
      params: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
          ),
        ),
      ),
      dialect: v.optional(DialectSchema),
      now: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
