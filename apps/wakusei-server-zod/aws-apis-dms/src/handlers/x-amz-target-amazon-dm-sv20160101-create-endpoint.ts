import { os } from '@orpc/server'
import { CreateEndpointMessageSchema, CreateEndpointResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101CreateEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
    description:
      "<p>Creates an endpoint using the provided settings.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>CreateEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
    successDescription: 'Success',
  })
  .input(CreateEndpointMessageSchema)
  .output(CreateEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
