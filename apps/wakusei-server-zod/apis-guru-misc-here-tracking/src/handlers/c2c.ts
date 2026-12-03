import { os } from '@orpc/server'
import * as z from 'zod'

export const postC2cV4Callback = os
  .route({
    method: 'POST',
    path: '/c2c/v4/callback',
    tags: ['C2C'],
    summary: 'Receives external device update reports',
    description:
      'External clouds can call this endpoint through their callback mechanism\nto report device updates. The format of the payload is driver specific.\n',
    successStatus: 204,
    successDescription: 'Successful',
  })
  .input(z.object({ apiKey: z.string().min(1).max(100) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getC2cV4Connectors = os
  .route({
    method: 'GET',
    path: '/c2c/v4/connectors',
    tags: ['C2C'],
    summary: 'Gets a list of connectors',
    description: 'Gets a list of cloud-to-cloud connectors for the project `projectId`.\n',
    successDescription: 'Successful',
  })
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postC2cV4Connectors = os
  .route({
    method: 'POST',
    path: '/c2c/v4/connectors',
    tags: ['C2C'],
    summary: 'Creates a connector',
    description:
      'Registers a cloud-to-cloud connector between the HERE Tracking project `projectId`\nand an external cloud using the cloud-to-cloud driver `driverId`\nand the external cloud access credentials.\n',
    successDescription: 'Successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getC2cV4ConnectorsExtDevicesExternalDeviceId = os
  .route({
    method: 'GET',
    path: '/c2c/v4/connectors/ext-devices/{externalDeviceId}',
    tags: ['C2C'],
    summary: 'Gets connector identifiers for an external device',
    description: 'Gets identifiers for connectors to which an external device belongs.',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      externalDeviceId: z.string().min(1).max(50),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getC2cV4ConnectorsConnectorId = os
  .route({
    method: 'GET',
    path: '/c2c/v4/connectors/{connectorId}',
    tags: ['C2C'],
    summary: 'Gets a connector info',
    description: 'Gets connector info for the connector `connectorId`.',
    successDescription: 'Successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putC2cV4ConnectorsConnectorId = os
  .route({
    method: 'PUT',
    path: '/c2c/v4/connectors/{connectorId}',
    tags: ['C2C'],
    summary: 'Updates a connector info',
    description: 'Updates the connector `connectorId` info.',
    successDescription: 'Successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteC2cV4ConnectorsConnectorId = os
  .route({
    method: 'DELETE',
    path: '/c2c/v4/connectors/{connectorId}',
    tags: ['C2C'],
    summary: 'Deletes a connector',
    description: 'Deletes the connector `connectorId`.',
    successStatus: 204,
    successDescription: 'Successful',
  })
  .input(
    z.object({
      connectorId: z.string().min(1).max(50),
      deleteDevices: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getC2cV4ConnectorsConnectorIdExtDevices = os
  .route({
    method: 'GET',
    path: '/c2c/v4/connectors/{connectorId}/ext-devices',
    tags: ['C2C'],
    summary: 'Gets all external devices under a connector',
    description: 'Gets all external devices under the connector `connectorId`.',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      connectorId: z.string().min(1).max(50),
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
              description: 'Other extra information related to the external device or shipment ID.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postC2cV4ConnectorsConnectorIdExtDevices = os
  .route({
    method: 'POST',
    path: '/c2c/v4/connectors/{connectorId}/ext-devices',
    tags: ['C2C'],
    summary: 'Adds external devices to a connector',
    description: 'Adds external devices to the connector `connectorId`.',
    successStatus: 204,
    successDescription: 'Successful',
  })
  .input(z.object({ connectorId: z.string().min(1).max(50) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteC2cV4ConnectorsConnectorIdExtDevicesBatch = os
  .route({
    method: 'DELETE',
    path: '/c2c/v4/connectors/{connectorId}/ext-devices-batch',
    tags: ['C2C'],
    summary: 'Removes a batch of external devices from a connector',
    description: 'Removes a batch of external devices from the connector `connectorId`.',
    successStatus: 204,
    successDescription: 'Successful',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId = os
  .route({
    method: 'DELETE',
    path: '/c2c/v4/connectors/{connectorId}/ext-devices/{externalDeviceId}',
    tags: ['C2C'],
    summary: 'Removes an external device from a connector',
    description: 'Removes the external device `externalDeviceId` from the connector `connectorId`.',
    successStatus: 204,
    successDescription: 'Successful',
  })
  .input(
    z.object({
      connectorId: z.string().min(1).max(50),
      externalDeviceId: z.string().min(1).max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getC2cV4Drivers = os
  .route({
    method: 'GET',
    path: '/c2c/v4/drivers',
    tags: ['C2C'],
    summary: 'Gets a list of drivers',
    description: 'Gets all cloud-to-cloud drivers that a user is authorized to use.',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
            driverId: z.string().min(1).max(50).meta({ description: 'Identifier of the driver.' }),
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
                label: z.string().meta({ description: 'Label of external cloud info parameter.' }),
              }),
            ),
            provider: z
              .string()
              .meta({
                description: 'Name/description of the external cloud that the driver represents.\n',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postC2cV4DriversDriverIdVerify = os
  .route({
    method: 'POST',
    path: '/c2c/v4/drivers/{driverId}/verify',
    tags: ['C2C'],
    summary: 'Validate and verify external cloud credentials for driver',
    description:
      'External cloud credentials to be validated for structure and fields provided.\nVerify external cloud authentication status.\n',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      driverId: z.string().min(1).max(50).meta({ description: 'Identifier of the driver.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getC2cV4Health = os
  .route({
    method: 'GET',
    path: '/c2c/v4/health',
    tags: ['C2C'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getC2cV4Version = os
  .route({
    method: 'GET',
    path: '/c2c/v4/version',
    tags: ['C2C'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
