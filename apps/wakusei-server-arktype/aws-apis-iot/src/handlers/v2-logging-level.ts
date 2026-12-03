import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListV2LoggingLevelsResponseSchema,
  LogTargetNameSchema,
  LogTargetTypeSchema,
} from '../components'

export const getV2LoggingLevel = os
  .route({
    method: 'GET',
    path: '/v2LoggingLevel',
    description:
      '<p>Lists logging levels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListV2LoggingLevels</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'targetType?': type("'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'"),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListV2LoggingLevelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LoggingLevel = os
  .route({
    method: 'POST',
    path: '/v2LoggingLevel',
    description:
      '<p>Sets the logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingLevel</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      logTarget: type({
        'targetType?': type(LogTargetTypeSchema).and(type('unknown').describe('The target type.')),
        'targetName?': type(LogTargetNameSchema).and(type('unknown').describe('The target name.')),
      }).describe('A log target.'),
      logLevel: type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe('The log level.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
