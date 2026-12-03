import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationAggregatorNameSchema,
  ExpressionSchema,
  LimitSchema,
  SelectAggregateResourceConfigResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceSelectAggregateResourceConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig',
    description:
      "<p>Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties.</p> <p>For more information about query components, see the <a href=\"https://docs.aws.amazon.com/config/latest/developerguide/query-components.html\"> <b>Query Components</b> </a> section in the Config Developer Guide.</p> <note> <p>If you run an aggregation query (i.e., using <code>GROUP BY</code> or using aggregate functions such as <code>COUNT</code>; e.g., <code>SELECT resourceId, COUNT(*) WHERE resourceType = 'AWS::IAM::Role' GROUP BY resourceId</code>) and do not specify the <code>MaxResults</code> or the <code>Limit</code> query parameters, the default page size is set to 500.</p> <p>If you run a non-aggregation query (i.e., not using <code>GROUP BY</code> or aggregate function; e.g., <code>SELECT * WHERE resourceType = 'AWS::IAM::Role'</code>) and do not specify the <code>MaxResults</code> or the <code>Limit</code> query parameters, the default page size is set to 25.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Expression: z.intersection(
        ExpressionSchema,
        z.any().meta({ description: 'The SQL query SELECT command. ' }),
      ),
      ConfigurationAggregatorName: z.intersection(
        ConfigurationAggregatorNameSchema,
        z.any().meta({ description: 'The name of the configuration aggregator.' }),
      ),
      MaxResults: z
        .intersection(
          LimitSchema,
          z
            .any()
            .meta({
              description:
                'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SelectAggregateResourceConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
