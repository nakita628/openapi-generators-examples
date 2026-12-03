import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProxyAnyPath = os
  .route({
    method: 'GET',
    path: '/proxy/{anyPath}',
    summary: 'Proxy GET request',
    description: 'Make a GET request with the Proxy.',
    successDescription: 'The response exactly as returned by the external API',
  })
  .input(v.object({ anyPath: v.string(), $ANY_QUERY_PARAMS: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProxyAnyPath = os
  .route({
    method: 'POST',
    path: '/proxy/{anyPath}',
    summary: 'Proxy POST request',
    description: 'Make a POST request with the Proxy.',
    successDescription: 'The response exactly as returned by the external API',
  })
  .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProxyAnyPath = os
  .route({
    method: 'PUT',
    path: '/proxy/{anyPath}',
    summary: 'Proxy PUT request',
    description: 'Make a PUT request with the Proxy.',
    successDescription: 'The response exactly as returned by the external API',
  })
  .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProxyAnyPath = os
  .route({
    method: 'DELETE',
    path: '/proxy/{anyPath}',
    summary: 'Proxy DELETE request',
    description: 'Make a DELETE request with the Proxy.',
    successDescription: 'The response exactly as returned by the external API',
  })
  .input(v.object({ anyPath: v.string(), $ANY_QUERY_PARAMS: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProxyAnyPath = os
  .route({
    method: 'PATCH',
    path: '/proxy/{anyPath}',
    summary: 'Proxy PATCH request',
    description: 'Make a PATCH request with the Proxy.',
    successDescription: 'The response exactly as returned by the external API',
  })
  .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
