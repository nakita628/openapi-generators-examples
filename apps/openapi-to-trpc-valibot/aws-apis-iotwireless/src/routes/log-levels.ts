import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetLogLevelsByResourceTypesResponseSchema,
  GetResourceLogLevelResponseSchema,
  PutResourceLogLevelResponseSchema,
  ResetAllResourceLogLevelsResponseSchema,
  ResetResourceLogLevelResponseSchema,
  UpdateLogLevelsByResourceTypesResponseSchema,
  WirelessDeviceLogOptionSchema,
  WirelessGatewayLogOptionSchema,
} from '../components'

const t = initTRPC.create()

export const logLevelsRouter = t.router({
  getLogLevels: t.procedure.output(GetLogLevelsByResourceTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLogLevels: t.procedure
    .input(
      v.partial(
        v.object({
          DefaultLogLevel: v.pipe(
            v.picklist(['INFO', 'ERROR', 'DISABLED']),
            v.description(
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
            ),
          ),
          WirelessDeviceLogOptions: v.pipe(
            v.array(WirelessDeviceLogOptionSchema),
            v.description('The list of wireless device log options.'),
          ),
          WirelessGatewayLogOptions: v.pipe(
            v.array(WirelessGatewayLogOptionSchema),
            v.description('The list of wireless gateway log options.'),
          ),
        }),
      ),
    )
    .output(UpdateLogLevelsByResourceTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogLevels: t.procedure.output(ResetAllResourceLogLevelsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
        resourceType: v.string(),
      }),
    )
    .output(GetResourceLogLevelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
        resourceType: v.string(),
        LogLevel: v.pipe(
          v.picklist(['INFO', 'ERROR', 'DISABLED']),
          v.description(
            'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          ),
        ),
      }),
    )
    .output(PutResourceLogLevelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
        resourceType: v.string(),
      }),
    )
    .output(ResetResourceLogLevelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
