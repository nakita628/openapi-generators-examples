import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      targetType: v.optional(
        v.picklist(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID']),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.object({
      logTarget: v.pipe(
        v.partial(
          v.object({
            targetType: v.intersect([
              LogTargetTypeSchema,
              v.pipe(v.any(), v.description('The target type.')),
            ]),
            targetName: v.intersect([
              LogTargetNameSchema,
              v.pipe(v.any(), v.description('The target name.')),
            ]),
          }),
        ),
        v.description('A log target.'),
      ),
      logLevel: v.pipe(
        v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']),
        v.description('The log level.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
