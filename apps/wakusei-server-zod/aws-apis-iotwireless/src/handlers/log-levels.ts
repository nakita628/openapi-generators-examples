import { os } from '@orpc/server'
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

export const getLogLevels = os
  .route({
    method: 'GET',
    path: '/log-levels',
    description:
      'Returns current default log levels or log levels by resource types. Based on resource types, log levels can be for wireless device log options or wireless gateway log options.',
    successDescription: 'Success',
  })
  .output(GetLogLevelsByResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogLevels = os
  .route({
    method: 'POST',
    path: '/log-levels',
    description:
      "Set default log level, or log levels by resource types. This can be for wireless device log options or wireless gateways log options and is used to control the log messages that'll be displayed in CloudWatch.",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogLevels = os
  .route({
    method: 'DELETE',
    path: '/log-levels',
    description:
      'Removes the log-level overrides for all resources; both wireless devices and wireless gateways.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .output(ResetAllResourceLogLevelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogLevelsResourceIdentifierResourceType = os
  .route({
    method: 'GET',
    path: '/log-levels/{ResourceIdentifier}#resourceType',
    description:
      'Fetches the log-level override, if any, for a given resource-ID and resource-type. It can be used for a wireless device or a wireless gateway.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogLevelsResourceIdentifierResourceType = os
  .route({
    method: 'PUT',
    path: '/log-levels/{ResourceIdentifier}#resourceType',
    description:
      'Sets the log-level override for a resource-ID and resource-type. This option can be specified for a wireless gateway or a wireless device. A limit of 200 log level override can be set per account.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogLevelsResourceIdentifierResourceType = os
  .route({
    method: 'DELETE',
    path: '/log-levels/{ResourceIdentifier}#resourceType',
    description:
      'Removes the log-level override, if any, for a specific resource-ID and resource-type. It can be used for a wireless device or a wireless gateway.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
