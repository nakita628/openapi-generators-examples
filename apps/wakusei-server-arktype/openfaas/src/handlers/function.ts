import { os } from '@orpc/server'
import { type } from 'arktype'

export const postFunctionFunctionName = os
  .route({
    method: 'POST',
    path: '/function/{functionName}',
    tags: ['function'],
    summary:
      'Synchronously invoke a function defined in te default OpenFaaS namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n',
    description: 'Invoke a function in the default OpenFaaS namespace.',
    successDescription: 'Value returned from function',
  })
  .input(type({ functionName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionFunctionNameNamespace = os
  .route({
    method: 'POST',
    path: '/function/{functionName}.{namespace}',
    tags: ['function'],
    summary:
      'Synchronously invoke a function defined in the specified namespace.\n\nAny additional path segments and query parameters will be passed to the function as is.\n',
    description: 'Invoke a function in an OpenFaaS namespace.',
    successDescription: 'Value returned from function',
  })
  .input(type({ functionName: type('string'), namespace: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
