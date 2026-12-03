import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128),
      ProvisionedConcurrentExecutions: z
        .int()
        .min(1)
        .meta({
          description:
            'The amount of provisioned concurrency to allocate for the version or alias.',
        }),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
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
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(140),
      Marker: z.string().exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      List: z.literal('ALL'),
    }),
  )
  .output(ListProvisionedConcurrencyConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
