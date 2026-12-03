import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  ListStatementsResponseSchema,
  StatementNameStringSchema,
  StatusStringSchema,
} from '../components'

export const postXAmzTargetRedshiftDataListStatements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RedshiftData.ListStatements',
    description:
      '<p>List of SQL statements. By default, only finished statements are shown. A token is returned to page through the statement list. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      RoleLevel: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                "A value that filters which statements to return in the response. If true, all statements run by the caller's IAM role are returned. If false, only statements run by the caller's IAM role in the current IAM session are returned. The default is true. ",
            }),
        )
        .exactOptional(),
      StatementName: z
        .intersection(
          StatementNameStringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the SQL statement specified as input to <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> to identify the query. You can list multiple statements by providing a prefix that matches the beginning of the statement name. For example, to list myStatement1, myStatement2, myStatement3, and so on, then provide the a value of <code>myStatement</code>. Data API does a case-sensitive match of SQL statement names to the prefix value you provide. ',
            }),
        )
        .exactOptional(),
      Status: z
        .intersection(
          StatusStringSchema,
          z
            .any()
            .meta({
              description:
                '<p>The status of the SQL statement to list. Status values are defined as follows: </p> <ul> <li> <p>ABORTED - The query run was stopped by the user. </p> </li> <li> <p>ALL - A status value that includes all query statuses. This value can be used to filter results. </p> </li> <li> <p>FAILED - The query run failed. </p> </li> <li> <p>FINISHED - The query has finished running. </p> </li> <li> <p>PICKED - The query has been chosen to be run. </p> </li> <li> <p>STARTED - The query run has started. </p> </li> <li> <p>SUBMITTED - The query was submitted, but not yet processed. </p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListStatementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
