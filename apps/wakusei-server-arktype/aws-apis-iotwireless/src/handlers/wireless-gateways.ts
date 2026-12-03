import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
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
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      IotCertificateId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The ID of the certificate to associate with the wireless gateway.'),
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
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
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
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      ThingArn: type('string').describe(
        'The ARN of the thing to associate with the wireless gateway.',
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
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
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
    type({
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the new resource.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      LoRaWAN: type({
        'GatewayEui?': type(GatewayEuiSchema).and(
          type('unknown').describe("The gateway's EUI value."),
        ),
        'RfRegion?': type(RfRegionSchema).and(
          type('unknown').describe('The frequency band (RFRegion) value.'),
        ),
        'JoinEuiFilters?': JoinEuiFiltersSchema,
        'NetIdFilters?': NetIdFiltersSchema,
        'SubBands?': SubBandsSchema,
        'Beaconing?': type(BeaconingSchema).and(
          type('unknown').describe(
            'Beaconing object information, which consists of the data rate and frequency parameters.',
          ),
        ),
        'MaxEirp?': type(GatewayMaxEirpSchema).and(type('unknown').describe('The MaxEIRP value.')),
      }).describe('LoRaWANGateway object.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
      'ClientRequestToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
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
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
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
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      WirelessGatewayTaskDefinitionId: type('string')
        .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The ID of the WirelessGatewayTaskDefinition.'),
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
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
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
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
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
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The new name of the resource.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      'JoinEuiFilters?': type(type(JoinEuiRangeSchema).array())
        .and(type('0 <= unknown[] <= 3'))
        .describe('A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.'),
      'NetIdFilters?': type(type(NetIdSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe(
          'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
        ),
      'MaxEirp?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(0)
        .atMost(30)
        .describe('The MaxEIRP value.'),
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
    type({
      Identifier: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      identifierType: type("'GatewayEui' | 'WirelessGatewayId' | 'ThingName'"),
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
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .output(GetWirelessGatewayFirmwareInformationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessGatewaysIdStatistics = os
  .route({
    method: 'GET',
    path: '/wireless-gateways/{Id}/statistics',
    description: 'Gets operating information about a wireless gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .output(GetWirelessGatewayStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
