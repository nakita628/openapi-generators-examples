import { os } from '@orpc/server'
import { ModifyEndpointMessageSchema, ModifyEndpointResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101ModifyEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
    description:
      "<p>Modifies the specified endpoint.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
    successDescription: 'Success',
  })
  .input(ModifyEndpointMessageSchema)
  .output(ModifyEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
