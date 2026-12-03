import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getLogLevels: t.procedure
    .output(Schema.toStandardSchemaV1(GetLogLevelsByResourceTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLogLevels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DefaultLogLevel: Schema.optionalKey(
            Schema.Literals(['INFO', 'ERROR', 'DISABLED']).annotate({
              description:
                'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
            }),
          ),
          WirelessDeviceLogOptions: Schema.optionalKey(
            Schema.Array(WirelessDeviceLogOptionSchema).annotate({
              description: 'The list of wireless device log options.',
            }),
          ),
          WirelessGatewayLogOptions: Schema.optionalKey(
            Schema.Array(WirelessGatewayLogOptionSchema).annotate({
              description: 'The list of wireless gateway log options.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLogLevelsByResourceTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogLevels: t.procedure
    .output(Schema.toStandardSchemaV1(ResetAllResourceLogLevelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
          resourceType: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetResourceLogLevelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
          resourceType: Schema.String,
          LogLevel: Schema.Literals(['INFO', 'ERROR', 'DISABLED']).annotate({
            description:
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutResourceLogLevelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
          resourceType: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetResourceLogLevelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
