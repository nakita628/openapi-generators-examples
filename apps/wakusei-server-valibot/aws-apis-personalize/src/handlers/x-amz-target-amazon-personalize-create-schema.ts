import { os } from '@orpc/server'
import { CreateSchemaRequestSchema, CreateSchemaResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeCreateSchema = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.CreateSchema',
    description:
      '<p>Creates an Amazon Personalize schema from the specified schema string. The schema you create must be in Avro JSON format.</p> <p>Amazon Personalize recognizes three schema variants. Each schema is associated with a dataset type and has a set of required field and keywords. If you are creating a schema for a dataset in a Domain dataset group, you provide the domain of the Domain dataset group. You specify a schema when you call <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.</p> <p class="title"> <b>Related APIs</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListSchemas.html">ListSchemas</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DeleteSchema.html">DeleteSchema</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(CreateSchemaRequestSchema)
  .output(CreateSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
