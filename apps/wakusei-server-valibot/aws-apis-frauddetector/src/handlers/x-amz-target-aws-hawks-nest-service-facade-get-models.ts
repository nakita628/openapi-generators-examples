import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetModelsResultSchema, ModelIdentifierSchema, ModelTypeEnumSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetModels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetModels',
    description:
      '<p>Gets one or more models. Gets all models for the Amazon Web Services account if no model type and no model id provided. Gets all models for the Amazon Web Services account and model type, if the model type is specified but model id is not provided. Gets a specific model if (model type, model id) tuple is specified. </p> <p>This is a paginated API. If you provide a null <code>maxResults</code>, this action retrieves a maximum of 10 records per page. If you provide a <code>maxResults</code>, the value must be between 1 and 10. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      modelId: v.optional(
        v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
      ),
      modelType: v.optional(
        v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type.'))]),
      ),
    }),
  )
  .output(GetModelsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
