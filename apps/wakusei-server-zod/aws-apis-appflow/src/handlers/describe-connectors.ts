import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      connectorTypes: z
        .array(ConnectorTypeSchema)
        .min(0)
        .max(100)
        .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' })
        .exactOptional(),
    }),
  )
  .output(DescribeConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
