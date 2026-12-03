import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ functionName: v.string() }))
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
  .input(v.object({ functionName: v.string(), namespace: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
