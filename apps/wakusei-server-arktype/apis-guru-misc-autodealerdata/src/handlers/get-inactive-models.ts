import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelRespSchema } from '../components'

export const getGetInactiveModels = os
  .route({
    method: 'GET',
    path: '/getInactiveModels',
    tags: ['Static Data', 'Starter Plan Or Greater'],
    summary: 'Get a list of model names including discontinued models',
    description:
      'Get all model names including discontinued models. Because these models are no longer built, or have very poor market performance\nthey are not incuded in the normal getModels endpoint. Many users itterate through the model names with our new vehicle sales\nendpoints and waste some of their quota making self contradictory requests. This endpoint was created to aleviate the use case where\nsomeone requests information on new vehicle sales for a model that has not been sold new for a long, long, time. \n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
    successDescription: 'Successful Response',
  })
  .input(type({ jwt: type('string'), brandName: type('string') }))
  .output(ModelRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
