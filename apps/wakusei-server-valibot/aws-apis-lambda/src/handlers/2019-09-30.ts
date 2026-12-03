import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetFunctionConcurrencyResponseSchema,
  GetProvisionedConcurrencyConfigResponseSchema,
  ListProvisionedConcurrencyConfigsResponseSchema,
  PutProvisionedConcurrencyConfigResponseSchema,
} from '../components'

export const get20190930FunctionsFunctionNameProvisionedConcurrencyQualifier = os
  .route({
    method: 'GET',
    path: '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    description:
      "Retrieves the provisioned concurrency configuration for a function's alias or version.",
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
      Qualifier: v.pipe(
        v.string(),
        v.regex(/(|[a-zA-Z0-9$_-]+)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(GetProvisionedConcurrencyConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20190930FunctionsFunctionNameProvisionedConcurrencyQualifier = os
  .route({
    method: 'PUT',
    path: '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    description: "Adds a provisioned concurrency configuration to a function's alias or version.",
    successStatus: 202,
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
      Qualifier: v.pipe(
        v.string(),
        v.regex(/(|[a-zA-Z0-9$_-]+)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      ProvisionedConcurrentExecutions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The amount of provisioned concurrency to allocate for the version or alias.',
        ),
      ),
    }),
  )
  .output(PutProvisionedConcurrencyConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20190930FunctionsFunctionNameProvisionedConcurrencyQualifier = os
  .route({
    method: 'DELETE',
    path: '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    description: 'Deletes the provisioned concurrency configuration for a function.',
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
      Qualifier: v.pipe(
        v.string(),
        v.regex(/(|[a-zA-Z0-9$_-]+)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20190930FunctionsFunctionNameConcurrency = os
  .route({
    method: 'GET',
    path: '/2019-09-30/functions/{FunctionName}/concurrency',
    description:
      'Returns details about the reserved concurrency configuration for a function. To set a concurrency limit for a function, use <a>PutFunctionConcurrency</a>.',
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
  .output(GetFunctionConcurrencyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20190930FunctionsFunctionNameProvisionedConcurrencyListALL = os
  .route({
    method: 'GET',
    path: '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#List=ALL',
    description: 'Retrieves a list of provisioned concurrency configurations for a function.',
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
      Marker: v.optional(v.string()),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      List: v.literal('ALL'),
    }),
  )
  .output(ListProvisionedConcurrencyConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
