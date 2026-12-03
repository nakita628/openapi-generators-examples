import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }))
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
    v.object({
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      ),
      pageToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Number of items returned in the response'),
      ),
      items: v.array(
        v.intersect([
          v.partial(
            v.object({
              connectorId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the connector.'),
              ),
              projectId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                ),
              ),
            }),
          ),
          v.pipe(
            v.object({
              description: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(200)),
                  v.description('Brief description of the connector.'),
                ),
              ),
              driverId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the driver to be used with this connector.'),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                ),
              ),
              externalCloudInfo: v.pipe(
                v.object({}),
                v.description(
                  "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                ),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                v.description('Name of the connector.'),
              ),
              refreshIntervalS: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(60)),
                  v.description(
                    "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                  ),
                ),
              ),
            }),
            v.metadata({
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
          v.partial(
            v.object({
              lastExecTs: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('Timestamp of the last connection execution.'),
              ),
            }),
          ),
          v.object({
            totalAddedDevices: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('Number of external devices added to the connector.'),
            ),
          }),
          v.object({
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp of the connector creation.'),
            ),
          }),
        ]),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Maximum number of items as specified in request'),
      ),
      nextPageToken: v.optional(
        v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
      ),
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
    v.object({
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('Brief description of the connector.'),
        ),
      ),
      driverId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the driver to be used with this connector.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
        ),
      ),
      externalCloudInfo: v.pipe(
        v.object({}),
        v.description(
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Name of the connector.'),
      ),
      refreshIntervalS: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60)),
          v.description(
            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          ),
        ),
      ),
    }),
  )
  .output(v.pipe(v.object({}), v.description('Identifier of the connector.')))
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
    v.object({
      externalDeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      items: v.array(
        v.strictObject({
          connectorId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the connector.'),
          ),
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
  .input(v.object({ connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)) }))
  .output(
    v.intersect([
      v.partial(
        v.object({
          connectorId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the connector.'),
          ),
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
      v.pipe(
        v.object({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(200)),
              v.description('Brief description of the connector.'),
            ),
          ),
          driverId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the driver to be used with this connector.'),
          ),
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            ),
          ),
          externalCloudInfo: v.pipe(
            v.object({}),
            v.description(
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('Name of the connector.'),
          ),
          refreshIntervalS: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(60)),
              v.description(
                "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              ),
            ),
          ),
        }),
        v.metadata({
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
      v.partial(
        v.object({
          lastExecTs: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Timestamp of the last connection execution.'),
          ),
        }),
      ),
      v.object({
        totalAddedDevices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Number of external devices added to the connector.'),
        ),
      }),
      v.object({
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of the connector creation.'),
        ),
      }),
    ]),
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
    v.object({
      connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('Brief description of the connector.'),
        ),
      ),
      driverId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the driver to be used with this connector.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
        ),
      ),
      externalCloudInfo: v.pipe(
        v.object({}),
        v.description(
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Name of the connector.'),
      ),
      refreshIntervalS: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60)),
          v.description(
            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          ),
        ),
      ),
    }),
  )
  .output(v.pipe(v.object({}), v.description('Identifier of the connector.')))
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
    v.object({
      connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      deleteDevices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      pageToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Number of items returned in the response'),
      ),
      items: v.array(
        v.strictObject({
          enabled: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
            ),
          ),
          externalDeviceId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the device on the external cloud.'),
          ),
          externalDeviceInfo: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                'Other extra information related to the external device or shipment ID.',
              ),
            ),
          ),
          info: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
              ),
            ),
          ),
          localDeviceId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Device id in TC. Either trackingId or shipmentId.'),
            ),
          ),
          provisioning: v.pipe(
            v.picklist(['provisioning', 'provisioned', 'failed']),
            v.description(
              'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
            ),
          ),
        }),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Maximum number of items as specified in request'),
      ),
      nextPageToken: v.optional(
        v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
      ),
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
  .input(v.object({ connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)) }))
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
    v.object({
      connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      externalDeviceIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Identifier of the device on the external cloud.'),
            ),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
      ),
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
    v.object({
      connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      externalDeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
    v.object({
      pageToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Number of items returned in the response'),
      ),
      items: v.array(
        v.pipe(
          v.strictObject({
            autoProvisionCallbackDevices: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If true, it indicates that this one is a self-provisioning callback driver.',
                ),
              ),
            ),
            driverId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Identifier of the driver.'),
            ),
            driverSyncMethod: v.pipe(
              v.picklist(['push', 'pull', 'none']),
              v.description('Driver synchronization method'),
            ),
            driverType: v.pipe(
              v.picklist(['tracker-device', 'transporter', 'internal']),
              v.description('Driver type.'),
            ),
            externalCloudInfoSchema: v.array(
              v.object({
                hidden: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Indicates whether cloud info parameter is hidden.'),
                  ),
                ),
                key: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(100)),
                  v.description('Key of external cloud info parameter.'),
                ),
                label: v.pipe(v.string(), v.description('Label of external cloud info parameter.')),
              }),
            ),
            provider: v.pipe(
              v.string(),
              v.description('Name/description of the external cloud that the driver represents.\n'),
            ),
            strategy: v.partial(
              v.object({
                managerId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Identifier of the manager.'),
                ),
                name: v.pipe(v.string(), v.description('A strategy name')),
              }),
            ),
            version: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Version number of the driver.'),
            ),
          }),
          v.metadata({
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
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Maximum number of items as specified in request'),
      ),
      nextPageToken: v.optional(
        v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
      ),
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
    v.object({
      driverId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the driver.'),
      ),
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
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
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
    v.pipe(
      v.any(),
      v.description(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
