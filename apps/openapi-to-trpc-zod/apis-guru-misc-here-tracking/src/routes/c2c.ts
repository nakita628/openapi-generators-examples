import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const c2cRouter = t.router({
  postC2cV4Callback: t.procedure
    .input(z.object({ apiKey: z.string().min(1).max(100), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Connectors: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(
                  z.object({
                    connectorId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({ description: 'Identifier of the connector.' })
                      .exactOptional(),
                    projectId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      description: z
                        .string()
                        .max(200)
                        .meta({ description: 'Brief description of the connector.' })
                        .exactOptional(),
                      driverId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description: 'Identifier of the driver to be used with this connector.',
                        }),
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                        }),
                      externalCloudInfo: z
                        .object({})
                        .meta({
                          description:
                            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                        }),
                      name: z
                        .string()
                        .min(1)
                        .max(100)
                        .meta({ description: 'Name of the connector.' }),
                      refreshIntervalS: z
                        .int()
                        .min(60)
                        .meta({
                          description:
                            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          driverId: 'my-driver-1-id',
                          enabled: true,
                          externalCloudInfo: {
                            extAppId: 'ext-app-id',
                            extUserId: 'ext-user-id',
                            extUserPassword: 'ext-user-password',
                          },
                          name: 'driver-name',
                          refreshIntervalS: 3600,
                        },
                      ],
                    }),
                ),
                z.object({
                  lastExecTs: z
                    .string()
                    .max(50)
                    .meta({ description: 'Timestamp of the last connection execution.' })
                    .exactOptional(),
                }),
              ),
              z.object({
                totalAddedDevices: z
                  .int()
                  .min(0)
                  .meta({ description: 'Number of external devices added to the connector.' }),
              }),
            ),
            z.object({
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp of the connector creation.' }),
            }),
          ),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4Connectors: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        description: z
          .string()
          .max(200)
          .meta({ description: 'Brief description of the connector.' })
          .exactOptional(),
        driverId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the driver to be used with this connector.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
          }),
        externalCloudInfo: z
          .object({})
          .meta({
            description:
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          }),
        name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
        refreshIntervalS: z
          .int()
          .min(60)
          .meta({
            description:
              "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Identifier of the connector.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsExtDevicesExternalDeviceId: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        externalDeviceId: z.string().min(1).max(50),
      }),
    )
    .output(
      z.strictObject({
        items: z.array(
          z.strictObject({
            connectorId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the connector.' }),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsConnectorId: t.procedure
    .input(z.object({ connectorId: z.string().min(1).max(50) }))
    .output(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.object({
                connectorId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Identifier of the connector.' })
                  .exactOptional(),
                projectId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                  })
                  .exactOptional(),
              }),
              z
                .object({
                  description: z
                    .string()
                    .max(200)
                    .meta({ description: 'Brief description of the connector.' })
                    .exactOptional(),
                  driverId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description: 'Identifier of the driver to be used with this connector.',
                    }),
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                    }),
                  externalCloudInfo: z
                    .object({})
                    .meta({
                      description:
                        "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                    }),
                  name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
                  refreshIntervalS: z
                    .int()
                    .min(60)
                    .meta({
                      description:
                        "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                    })
                    .exactOptional(),
                })
                .meta({
                  examples: [
                    {
                      driverId: 'my-driver-1-id',
                      enabled: true,
                      externalCloudInfo: {
                        extAppId: 'ext-app-id',
                        extUserId: 'ext-user-id',
                        extUserPassword: 'ext-user-password',
                      },
                      name: 'driver-name',
                      refreshIntervalS: 3600,
                    },
                  ],
                }),
            ),
            z.object({
              lastExecTs: z
                .string()
                .max(50)
                .meta({ description: 'Timestamp of the last connection execution.' })
                .exactOptional(),
            }),
          ),
          z.object({
            totalAddedDevices: z
              .int()
              .min(0)
              .meta({ description: 'Number of external devices added to the connector.' }),
          }),
        ),
        z.object({
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp of the connector creation.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putC2cV4ConnectorsConnectorId: t.procedure
    .input(
      z.object({
        connectorId: z.string().min(1).max(50),
        description: z
          .string()
          .max(200)
          .meta({ description: 'Brief description of the connector.' })
          .exactOptional(),
        driverId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the driver to be used with this connector.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
          }),
        externalCloudInfo: z
          .object({})
          .meta({
            description:
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          }),
        name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
        refreshIntervalS: z
          .int()
          .min(60)
          .meta({
            description:
              "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'Identifier of the connector.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorId: t.procedure
    .input(
      z.object({
        connectorId: z.string().min(1).max(50),
        deleteDevices: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsConnectorIdExtDevices: t.procedure
    .input(
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        connectorId: z.string().min(1).max(50),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z.strictObject({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
              }),
            externalDeviceId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the device on the external cloud.' }),
            externalDeviceInfo: z
              .object({})
              .meta({
                description:
                  'Other extra information related to the external device or shipment ID.',
              })
              .exactOptional(),
            info: z
              .object({})
              .meta({
                description:
                  "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
              })
              .exactOptional(),
            localDeviceId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Device id in TC. Either trackingId or shipmentId.' })
              .exactOptional(),
            provisioning: z
              .enum(['provisioning', 'provisioned', 'failed'])
              .meta({
                description:
                  'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
              }),
          }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4ConnectorsConnectorIdExtDevices: t.procedure
    .input(
      z.object({
        connectorId: z.string().min(1).max(50),
        body: z
          .array(
            z.strictObject({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
                })
                .exactOptional(),
              externalDeviceId: z.string().min(1).max(50),
              externalDeviceInfo: z
                .object({})
                .meta({
                  description:
                    'Other extra information related to the external device or shipment ID.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(100),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorIdExtDevicesBatch: t.procedure
    .input(
      z.object({
        connectorId: z.string().min(1).max(50),
        externalDeviceIds: z
          .array(
            z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the device on the external cloud.' }),
          )
          .min(1)
          .max(100)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId: t.procedure
    .input(
      z.object({
        connectorId: z.string().min(1).max(50),
        externalDeviceId: z.string().min(1).max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Drivers: t.procedure
    .input(
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z
            .strictObject({
              autoProvisionCallbackDevices: z
                .boolean()
                .meta({
                  description:
                    'If true, it indicates that this one is a self-provisioning callback driver.',
                })
                .exactOptional(),
              driverId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the driver.' }),
              driverSyncMethod: z
                .enum(['push', 'pull', 'none'])
                .meta({ description: 'Driver synchronization method' }),
              driverType: z
                .enum(['tracker-device', 'transporter', 'internal'])
                .meta({ description: 'Driver type.' }),
              externalCloudInfoSchema: z.array(
                z.object({
                  hidden: z
                    .boolean()
                    .meta({ description: 'Indicates whether cloud info parameter is hidden.' })
                    .exactOptional(),
                  key: z
                    .string()
                    .max(100)
                    .meta({ description: 'Key of external cloud info parameter.' }),
                  label: z
                    .string()
                    .meta({ description: 'Label of external cloud info parameter.' }),
                }),
              ),
              provider: z
                .string()
                .meta({
                  description:
                    'Name/description of the external cloud that the driver represents.\n',
                }),
              strategy: z.object({
                managerId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Identifier of the manager.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'A strategy name' }).exactOptional(),
              }),
              version: z.int().meta({ description: 'Version number of the driver.' }),
            })
            .meta({
              examples: [
                {
                  autoProvisionCallbackDevices: true,
                  driverId: 'my-driver-1-id',
                  driverSyncMethod: 'pull',
                  driverType: 'internal',
                  externalCloudInfoSchema: [{}],
                  provider: 'External Cloud 1',
                  strategy: { managerId: 'my-manager-1-id', name: 'my-manager-1' },
                  version: 0,
                },
              ],
            }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4DriversDriverIdVerify: t.procedure
    .input(
      z.object({
        driverId: z.string().min(1).max(50).meta({ description: 'Identifier of the driver.' }),
        body: z
          .object({})
          .meta({
            description:
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
