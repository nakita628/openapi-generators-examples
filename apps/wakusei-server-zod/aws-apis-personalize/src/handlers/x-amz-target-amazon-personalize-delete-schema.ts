import { os } from '@orpc/server'
import { DeleteSchemaRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteSchema = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteSchema',
    description:
      'Deletes a schema. Before deleting a schema, you must delete all datasets referencing the schema. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
    successDescription: 'Success',
  })
  .input(DeleteSchemaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
