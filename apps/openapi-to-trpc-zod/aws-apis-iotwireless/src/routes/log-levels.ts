import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        DefaultLogLevel: z
          .enum(['INFO', 'ERROR', 'DISABLED'])
          .meta({
            description:
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          })
          .exactOptional(),
        WirelessDeviceLogOptions: z
          .array(WirelessDeviceLogOptionSchema)
          .meta({ description: 'The list of wireless device log options.' })
          .exactOptional(),
        WirelessGatewayLogOptions: z
          .array(WirelessGatewayLogOptionSchema)
          .meta({ description: 'The list of wireless gateway log options.' })
          .exactOptional(),
      }),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .max(256)
          .meta({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
        resourceType: z.string(),
      }),
    )
    .output(GetResourceLogLevelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .max(256)
          .meta({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
        resourceType: z.string(),
        LogLevel: z
          .enum(['INFO', 'ERROR', 'DISABLED'])
          .meta({
            description:
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          }),
      }),
    )
    .output(PutResourceLogLevelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z
          .string()
          .max(256)
          .meta({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
        resourceType: z.string(),
      }),
    )
    .output(ResetResourceLogLevelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
