import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListV2LoggingLevelsResponseSchema,
  LogTargetNameSchema,
  LogTargetTypeSchema,
} from '../components'

const t = initTRPC.create()

export const v2LoggingLevelRouter = t.router({
  getV2LoggingLevel: t.procedure
    .input(
      v.partial(
        v.object({
          targetType: v.picklist([
            'DEFAULT',
            'THING_GROUP',
            'CLIENT_ID',
            'SOURCE_IP',
            'PRINCIPAL_ID',
          ]),
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListV2LoggingLevelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoggingLevel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
