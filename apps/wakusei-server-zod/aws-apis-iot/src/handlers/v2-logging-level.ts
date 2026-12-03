import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      targetType: z
        .enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'])
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      logTarget: z
        .object({
          targetType: z
            .intersection(LogTargetTypeSchema, z.any().meta({ description: 'The target type.' }))
            .exactOptional(),
          targetName: z
            .intersection(LogTargetNameSchema, z.any().meta({ description: 'The target name.' }))
            .exactOptional(),
        })
        .meta({ description: 'A log target.' }),
      logLevel: z
        .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
        .meta({ description: 'The log level.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
