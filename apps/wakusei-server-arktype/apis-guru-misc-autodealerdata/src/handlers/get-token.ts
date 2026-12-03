import { os } from '@orpc/server'
import { type } from 'arktype'
import { JSONWebTokenSchema } from '../components'

export const getGetToken = os
  .route({
    method: 'GET',
    path: '/getToken',
    tags: ['Authentication'],
    summary: 'Get a JWT from your API credentials',
    description:
      'This is the first function you should call. \n\nIf you are accessing our API through a third party provider they will handle authenticating to our API for you \nand you will not need call this function or retrieve a JSON Web Token. \n\nAll other functions require the JSON Web Token (JWT) from this function to \nbe incuded in their arguments. The value of the "token" field is the actual JWT and any other values in the returned JSON\nare metadata there for your convenience. Tokens are valid for a default of 1 hour (3600 seconds). If you try calling an\nAPI endpoint with a missing, invalid, or expired JWT it will return a HTTP 403 code. You would then need to call this end point\nto get a new token.',
    successDescription: 'Successful Response',
  })
  .input(type({ apiID: type('string'), apiKey: type('string') }))
  .output(JSONWebTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetToken = os
  .route({
    method: 'POST',
    path: '/getToken',
    tags: ['Authentication'],
    summary: 'Get a JWT from your API credentials',
    description:
      'This is the first function you should call. \n\nIf you are accessing our API through a third party provider they will handle authenticating to our API for you \nand you will not need call this function or retrieve a JSON Web Token. \n\nAll other functions require the JSON Web Token (JWT) from this function to \nbe incuded in their arguments. The value of the "token" field is the actual JWT and any other values in the returned JSON\nare metadata there for your convenience. Tokens are valid for a default of 1 hour (3600 seconds). If you try calling an\nAPI endpoint with a missing, invalid, or expired JWT it will return a HTTP 403 code. You would then need to call this end point\nto get a new token.',
    successDescription: 'Successful Response',
  })
  .input(type({ apiID: type('string'), apiKey: type('string') }))
  .output(JSONWebTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
