import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAsyncFunctionFunctionName = os
  .route({
    method: 'POST',
    path: '/async-function/{functionName}',
    tags: ['function'],
    summary:
      'Invoke a function asynchronously in the default OpenFaaS namespace\n\nAny additional path segments and query parameters will be passed to the function as is.\n\nSee https://docs.openfaas.com/reference/async/.\n',
    description: 'Invoke a function asynchronously',
    successStatus: 202,
    successDescription: 'Request accepted and queued',
  })
  .input(type({ functionName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAsyncFunctionFunctionNameNamespace = os
  .route({
    method: 'POST',
    path: '/async-function/{functionName}.{namespace}',
    tags: ['function'],
    summary:
      'Invoke a function asynchronously in an OpenFaaS namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n\nSee https://docs.openfaas.com/reference/async/.\n',
    description: 'Invoke a function asynchronously in an OpenFaaS namespace.',
    successStatus: 202,
    successDescription: 'Request accepted and queued',
  })
  .input(type({ functionName: type('string'), namespace: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
