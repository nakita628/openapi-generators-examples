import { os } from '@orpc/server'
import { QueryRequestBodySchema, QueryResultsSchema } from '../components'

export const postQuery = os
  .route({
    method: 'POST',
    path: '/query',
    tags: ['Query'],
    summary: 'Box Query',
    description:
      'Runs a query to discover Box items using a logical predicate, similar to a SQL\nWHERE clause. The predicate can filter across multiple metadata templates and\nitem fields in a single request. Results can be sorted, paginated with markers,\nand shaped with fields so each entry includes additional item or metadata\nattributes.\n\nThis is the item-retrieval endpoint in the Query API (version 2026.0). Unlike\nthe [Metadata Query API](https://developer.box.com/reference/post-metadata-queries-execute-read),\nit is not limited to a single metadata template or to files and folders. For\ntotals and grouped metrics over the same predicates, use\n[Query Insights](https://developer.box.com/reference/v2026.0/post-query-insights)\ninstead of paging through every matching item.\n\nFor predicate syntax, parameters, examples, pagination behavior, and error\ncodes, see the\n[Box Query guide](https://developer.box.com/guides/query/box-query). For shared\nresponse schemas, including Query results and result entries, see\n[Query resources](https://developer.box.com/reference/v2026.0/query-resources).',
    successDescription: 'Returns a paginated list of items matching the query.',
  })
  .input(QueryRequestBodySchema)
  .output(QueryResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
