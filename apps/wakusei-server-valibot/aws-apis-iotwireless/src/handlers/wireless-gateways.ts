import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
    v.object({
      Id: v.pipe(v.string(), v.maxCodePoints(256)),
      IotCertificateId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description('The ID of the certificate to associate with the wireless gateway.'),
      ),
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
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
    v.object({
      Id: v.pipe(v.string(), v.maxCodePoints(256)),
      ThingArn: v.pipe(
        v.string(),
        v.description('The ARN of the thing to associate with the wireless gateway.'),
      ),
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
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
    v.object({
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The name of the new resource.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The description of the new resource.'),
        ),
      ),
      LoRaWAN: v.pipe(
        v.partial(
          v.object({
            GatewayEui: v.intersect([
              GatewayEuiSchema,
              v.pipe(v.any(), v.description("The gateway's EUI value.")),
            ]),
            RfRegion: v.intersect([
              RfRegionSchema,
              v.pipe(v.any(), v.description('The frequency band (RFRegion) value.')),
            ]),
            JoinEuiFilters: JoinEuiFiltersSchema,
            NetIdFilters: NetIdFiltersSchema,
            SubBands: SubBandsSchema,
            Beaconing: v.intersect([
              BeaconingSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Beaconing object information, which consists of the data rate and frequency parameters.',
                ),
              ),
            ]),
            MaxEirp: v.intersect([
              GatewayMaxEirpSchema,
              v.pipe(v.any(), v.description('The MaxEIRP value.')),
            ]),
          }),
        ),
        v.description('LoRaWANGateway object.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        ),
      ),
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
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
    v.object({
      Id: v.pipe(v.string(), v.maxCodePoints(256)),
      WirelessGatewayTaskDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
          v.maxCodePoints(36),
        ),
        v.description('The ID of the WirelessGatewayTaskDefinition.'),
      ),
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
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
    v.object({
      Id: v.pipe(v.string(), v.maxCodePoints(256)),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The new name of the resource.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The description of the new resource.'),
        ),
      ),
      JoinEuiFilters: v.optional(
        v.pipe(
          v.pipe(v.array(JoinEuiRangeSchema), v.minLength(0), v.maxLength(3)),
          v.description('A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.'),
        ),
      ),
      NetIdFilters: v.optional(
        v.pipe(
          v.pipe(v.array(NetIdSchema), v.minLength(0), v.maxLength(10)),
          v.description(
            'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
          ),
        ),
      ),
      MaxEirp: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(30),
          ),
          v.description('The MaxEIRP value.'),
        ),
      ),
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
    v.object({
      Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
      identifierType: v.picklist(['GatewayEui', 'WirelessGatewayId', 'ThingName']),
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
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
  .output(GetWirelessGatewayFirmwareInformationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGatewaysIdStatistics = os
  .route({
    method: 'GET',
    path: '/wireless-gateways/{Id}/statistics',
    description: 'Gets operating information about a wireless gateway.',
    successDescription: 'Success',
  })
  .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
  .output(GetWirelessGatewayStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
