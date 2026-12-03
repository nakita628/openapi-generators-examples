import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  CreateAllowedOriginRequestSchema,
  GenerateClientKeyResponseSchema,
  MeApiCredentialSchema,
} from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['My API credential'],
    summary: 'Get API credential details',
    description:
      'Returns your [API credential](https://docs.adyen.com/development-resources/api-credentials) details based on the API Key you used in the request.\n\nYou can make this request with any of the Management API roles.',
    successDescription: 'OK - the request has succeeded.',
  })
  .output(MeApiCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAllowedOrigins = os
  .route({
    method: 'GET',
    path: '/me/allowedOrigins',
    tags: ['My API credential'],
    summary: 'Get allowed origins',
    description:
      'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) of your [API credential](https://docs.adyen.com/development-resources/api-credentials) based on the API key you used in the request.\n\nYou can make this request with any of the Management API roles.',
    successDescription: 'OK - the request has succeeded.',
  })
  .output(AllowedOriginsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeAllowedOrigins = os
  .route({
    method: 'POST',
    path: '/me/allowedOrigins',
    tags: ['My API credential'],
    summary: 'Add allowed origin',
    description:
      'Adds an allowed origin to the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) of your API credential.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CreateAllowedOriginRequestSchema)
  .output(AllowedOriginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAllowedOriginsOriginId = os
  .route({
    method: 'GET',
    path: '/me/allowedOrigins/{originId}',
    tags: ['My API credential'],
    summary: 'Get allowed origin details',
    description:
      'Returns the details of the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) specified in the path.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(type({ originId: type('string') }))
  .output(AllowedOriginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeAllowedOriginsOriginId = os
  .route({
    method: 'DELETE',
    path: '/me/allowedOrigins/{originId}',
    tags: ['My API credential'],
    summary: 'Remove allowed origin',
    description:
      'Removes the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) specified in the path.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(type({ originId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeGenerateClientKey = os
  .route({
    method: 'POST',
    path: '/me/generateClientKey',
    tags: ['My API credential'],
    summary: 'Generate a client key',
    description:
      'Generates a new [client key](https://docs.adyen.com/development-resources/client-side-authentication/) used to authenticate requests from your payment environment.\nYou can use the new client key a few minutes after generating it.\nThe old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
    successDescription: 'OK - the request has succeeded.',
  })
  .output(GenerateClientKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
