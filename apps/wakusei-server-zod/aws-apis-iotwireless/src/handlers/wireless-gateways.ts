import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssociateWirelessGatewayWithCertificateResponseSchema,
  AssociateWirelessGatewayWithThingResponseSchema,
  BeaconingSchema,
  CreateWirelessGatewayResponseSchema,
  CreateWirelessGatewayTaskResponseSchema,
  DeleteWirelessGatewayResponseSchema,
  DeleteWirelessGatewayTaskResponseSchema,
  DisassociateWirelessGatewayFromCertificateResponseSchema,
  DisassociateWirelessGatewayFromThingResponseSchema,
  GatewayEuiSchema,
  GatewayMaxEirpSchema,
  GetWirelessGatewayCertificateResponseSchema,
  GetWirelessGatewayFirmwareInformationResponseSchema,
  GetWirelessGatewayResponseSchema,
  GetWirelessGatewayStatisticsResponseSchema,
  GetWirelessGatewayTaskResponseSchema,
  JoinEuiFiltersSchema,
  JoinEuiRangeSchema,
  ListWirelessGatewaysResponseSchema,
  NetIdFiltersSchema,
  NetIdSchema,
  RfRegionSchema,
  SubBandsSchema,
  TagSchema,
  UpdateWirelessGatewayResponseSchema,
} from '../components'

export const getWirelessGatewaysIdCertificate = os
  .route({
    method: 'GET',
    path: '/wireless-gateways/{Id}/certificate',
    description:
      'Gets the ID of the certificate that is currently associated with a wireless gateway.',
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(GetWirelessGatewayCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessGatewaysIdCertificate = os
  .route({
    method: 'PUT',
    path: '/wireless-gateways/{Id}/certificate',
    description: 'Associates a wireless gateway with a certificate.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z.string().max(256),
      IotCertificateId: z
        .string()
        .min(1)
        .max(4096)
        .meta({ description: 'The ID of the certificate to associate with the wireless gateway.' }),
    }),
  )
  .output(AssociateWirelessGatewayWithCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessGatewaysIdCertificate = os
  .route({
    method: 'DELETE',
    path: '/wireless-gateways/{Id}/certificate',
    description: 'Disassociates a wireless gateway from its currently associated certificate.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(DisassociateWirelessGatewayFromCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessGatewaysIdThing = os
  .route({
    method: 'PUT',
    path: '/wireless-gateways/{Id}/thing',
    description: 'Associates a wireless gateway with a thing.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z.string().max(256),
      ThingArn: z
        .string()
        .meta({ description: 'The ARN of the thing to associate with the wireless gateway.' }),
    }),
  )
  .output(AssociateWirelessGatewayWithThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessGatewaysIdThing = os
  .route({
    method: 'DELETE',
    path: '/wireless-gateways/{Id}/thing',
    description: 'Disassociates a wireless gateway from its currently associated thing.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(DisassociateWirelessGatewayFromThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGateways = os
  .route({
    method: 'GET',
    path: '/wireless-gateways',
    description: 'Lists the wireless gateways registered to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().max(4096).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListWirelessGatewaysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessGateways = os
  .route({
    method: 'POST',
    path: '/wireless-gateways',
    description: 'Provisions a wireless gateway.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .max(256)
        .meta({ description: 'The name of the new resource.' })
        .exactOptional(),
      Description: z
        .string()
        .max(2048)
        .meta({ description: 'The description of the new resource.' })
        .exactOptional(),
      LoRaWAN: z
        .object({
          GatewayEui: z
            .intersection(
              GatewayEuiSchema,
              z.any().meta({ description: "The gateway's EUI value." }),
            )
            .exactOptional(),
          RfRegion: z
            .intersection(
              RfRegionSchema,
              z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
            )
            .exactOptional(),
          JoinEuiFilters: JoinEuiFiltersSchema.exactOptional(),
          NetIdFilters: NetIdFiltersSchema.exactOptional(),
          SubBands: SubBandsSchema.exactOptional(),
          Beaconing: z
            .intersection(
              BeaconingSchema,
              z
                .any()
                .meta({
                  description:
                    'Beaconing object information, which consists of the data rate and frequency parameters.',
                }),
            )
            .exactOptional(),
          MaxEirp: z
            .intersection(GatewayMaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
            .exactOptional(),
        })
        .meta({ description: 'LoRaWANGateway object.' }),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateWirelessGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGatewaysIdTasks = os
  .route({
    method: 'GET',
    path: '/wireless-gateways/{Id}/tasks',
    description: 'Gets information about a wireless gateway task.',
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(GetWirelessGatewayTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessGatewaysIdTasks = os
  .route({
    method: 'POST',
    path: '/wireless-gateways/{Id}/tasks',
    description: 'Creates a task for a wireless gateway.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z.string().max(256),
      WirelessGatewayTaskDefinitionId: z
        .string()
        .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
        .max(36)
        .meta({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
    }),
  )
  .output(CreateWirelessGatewayTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessGatewaysIdTasks = os
  .route({
    method: 'DELETE',
    path: '/wireless-gateways/{Id}/tasks',
    description: 'Deletes a wireless gateway task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(DeleteWirelessGatewayTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessGatewaysId = os
  .route({
    method: 'DELETE',
    path: '/wireless-gateways/{Id}',
    description: 'Deletes a wireless gateway.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(DeleteWirelessGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessGatewaysId = os
  .route({
    method: 'PATCH',
    path: '/wireless-gateways/{Id}',
    description: 'Updates properties of a wireless gateway.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z.string().max(256),
      Name: z
        .string()
        .max(256)
        .meta({ description: 'The new name of the resource.' })
        .exactOptional(),
      Description: z
        .string()
        .max(2048)
        .meta({ description: 'The description of the new resource.' })
        .exactOptional(),
      JoinEuiFilters: z
        .array(JoinEuiRangeSchema)
        .min(0)
        .max(3)
        .meta({
          description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.',
        })
        .exactOptional(),
      NetIdFilters: z
        .array(NetIdSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
        })
        .exactOptional(),
      MaxEirp: z
        .float32()
        .min(0)
        .max(30)
        .meta({ description: 'The MaxEIRP value.' })
        .exactOptional(),
    }),
  )
  .output(UpdateWirelessGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGatewaysIdentifierIdentifierType = os
  .route({
    method: 'GET',
    path: '/wireless-gateways/{Identifier}#identifierType',
    description: 'Gets information about a wireless gateway.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Identifier: z.string().max(256),
      identifierType: z.enum(['GatewayEui', 'WirelessGatewayId', 'ThingName']),
    }),
  )
  .output(GetWirelessGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGatewaysIdFirmwareInformation = os
  .route({
    method: 'GET',
    path: '/wireless-gateways/{Id}/firmware-information',
    description: 'Gets the firmware version and other information about a wireless gateway.',
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(GetWirelessGatewayFirmwareInformationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGatewaysIdStatistics = os
  .route({
    method: 'GET',
    path: '/wireless-gateways/{Id}/statistics',
    description: 'Gets operating information about a wireless gateway.',
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(GetWirelessGatewayStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
