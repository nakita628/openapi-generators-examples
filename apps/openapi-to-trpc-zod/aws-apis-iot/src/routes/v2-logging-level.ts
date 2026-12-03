import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListV2LoggingLevelsResponseSchema,
  LogTargetNameSchema,
  LogTargetTypeSchema,
} from '../components'

const t = initTRPC.create()

export const v2LoggingLevelRouter = t.router({
  getV2LoggingLevel: t.procedure
    .input(
      z.object({
        targetType: z
          .enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListV2LoggingLevelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoggingLevel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
