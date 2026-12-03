import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetFunctionCodeSigningConfigResponseSchema,
  PutFunctionCodeSigningConfigResponseSchema,
} from '../components'

export const get20200630FunctionsFunctionNameCodeSigningConfig = os
  .route({
    method: 'GET',
    path: '/2020-06-30/functions/{FunctionName}/code-signing-config',
    description: 'Returns the code signing configuration for the specified function.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      FunctionName: v.pipe(
        v.string(),
        v.regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
    }),
  )
  .output(GetFunctionCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20200630FunctionsFunctionNameCodeSigningConfig = os
  .route({
    method: 'PUT',
    path: '/2020-06-30/functions/{FunctionName}/code-signing-config',
    description:
      'Update the code signing configuration for the function. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      FunctionName: v.pipe(
        v.string(),
        v.regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      CodeSigningConfigArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          ),
          v.maxCodePoints(200),
        ),
        v.description('The The Amazon Resource Name (ARN) of the code signing configuration.'),
      ),
    }),
  )
  .output(PutFunctionCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200630FunctionsFunctionNameCodeSigningConfig = os
  .route({
    method: 'DELETE',
    path: '/2020-06-30/functions/{FunctionName}/code-signing-config',
    description: 'Removes the code signing configuration from the function.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      FunctionName: v.pipe(
        v.string(),
        v.regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
