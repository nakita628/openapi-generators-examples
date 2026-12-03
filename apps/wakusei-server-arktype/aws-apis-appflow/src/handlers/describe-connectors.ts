import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConnectorTypeSchema, DescribeConnectorsResponseSchema } from '../components'

export const postDescribeConnectors = os
  .route({
    method: 'POST',
    path: '/describe-connectors',
    description:
      " Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If there are more connectors than can be returned in one page, the response contains a <code>nextToken</code> object, which can be be passed in to the next call to the <code>DescribeConnectors</code> API operation to retrieve the next page. ",
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'connectorTypes?': type(type(ConnectorTypeSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
    }),
  )
  .output(DescribeConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
