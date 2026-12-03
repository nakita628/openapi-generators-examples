import { os } from '@orpc/server'
import { DiscoverInputSchemaRequestSchema, DiscoverInputSchemaResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523DiscoverInputSchema = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema',
    description:
      '<p>Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema.</p> <p> You can use the inferred schema when configuring a streaming source for your application. When you create an application using the Kinesis Data Analytics console, the console uses this operation to infer a schema and show it in the console user interface. </p>',
    successDescription: 'Success',
  })
  .input(DiscoverInputSchemaRequestSchema)
  .output(DiscoverInputSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
