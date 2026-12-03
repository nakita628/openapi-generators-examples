import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CatalogIdStringSchema,
  ResourceShareTypeSchema,
  SearchPropertyPredicatesSchema,
  SearchTablesResponseSchema,
  SortCriteriaSchema,
  ValueStringSchema,
} from '../components'

export const postXAmzTargetAWSGlueSearchTables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.SearchTables',
    description:
      '<p>Searches a set of tables based on properties in the table metadata as well as on the parent database. You can search against text or filter conditions. </p> <p>You can only get tables that you have access to based on the security policies defined in Lake Formation. You need at least a read-only access to the table for it to be returned. If you do not have access to all the columns in the table, these columns will not be searched against when returning the list of tables back to you. If you have access to the columns but not the data in the columns, those columns and the associated metadata for those columns will be included in the search. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .intersection(
          CatalogIdStringSchema,
          z
            .any()
            .meta({
              description: 'A unique identifier, consisting of <code> <i>account_id</i> </code>.',
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          SearchPropertyPredicatesSchema,
          z
            .any()
            .meta({
              description:
                '<p>A list of key-value pairs, and a comparator used to filter the search results. Returns all entities matching the predicate.</p> <p>The <code>Comparator</code> member of the <code>PropertyPredicate</code> struct is used only for time fields, and can be omitted for other field types. Also, when comparing string values, such as when <code>Key=Name</code>, a fuzzy match algorithm is used. The <code>Key</code> field (for example, the value of the <code>Name</code> field) is split on certain punctuation characters, for example, -, :, #, etc. into tokens. Then each token is exact-match compared with the <code>Value</code> member of <code>PropertyPredicate</code>. For example, if <code>Key=Name</code> and <code>Value=link</code>, tables named <code>customer-link</code> and <code>xx-link-yy</code> are returned, but <code>xxlinkyy</code> is not returned.</p>',
            }),
        )
        .exactOptional(),
      SearchText: z
        .intersection(
          ValueStringSchema,
          z
            .any()
            .meta({
              description:
                '<p>A string used for a text search.</p> <p>Specifying a value in quotes filters based on an exact match to the value.</p>',
            }),
        )
        .exactOptional(),
      SortCriteria: z
        .intersection(
          SortCriteriaSchema,
          z
            .any()
            .meta({
              description:
                'A list of criteria for sorting the results by a field name, in an ascending or descending order.',
            }),
        )
        .exactOptional(),
      ResourceShareType: z
        .intersection(
          ResourceShareTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>Allows you to specify that you want to search the tables shared with your account. The allowable values are <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FOREIGN</code>, will search the tables shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will search the tables shared with your account, as well as the tables in yor local account. </p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
