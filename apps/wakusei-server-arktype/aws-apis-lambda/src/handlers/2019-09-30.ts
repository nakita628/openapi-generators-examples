import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      Qualifier: type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      Qualifier: type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ProvisionedConcurrentExecutions: type('number.integer >= 1').describe(
        'The amount of provisioned concurrency to allocate for the version or alias.',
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
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      Qualifier: type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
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
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      'Marker?': type('string'),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      List: type("'ALL'"),
    }),
  )
  .output(ListProvisionedConcurrencyConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
