import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const c2cRouter = t.router({
  postC2cV4Callback: t.procedure
    .input(
      v.object({
        apiKey: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Connectors: t.procedure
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4Connectors: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsExtDevicesExternalDeviceId: t.procedure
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
        externalDeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsConnectorId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putC2cV4ConnectorsConnectorId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorId: t.procedure
    .input(
      v.object({
        connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        deleteDevices: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsConnectorIdExtDevices: t.procedure
    .input(
      v.object({
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4ConnectorsConnectorIdExtDevices: t.procedure
    .input(
      v.object({
        connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        body: v.pipe(
          v.array(
            v.strictObject({
              enabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
                  ),
                ),
              ),
              externalDeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              externalDeviceInfo: v.optional(
                v.pipe(
                  v.object({}),
                  v.description(
                    'Other extra information related to the external device or shipment ID.',
                  ),
                ),
              ),
            }),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorIdExtDevicesBatch: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId: t.procedure
    .input(
      v.object({
        connectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        externalDeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Drivers: t.procedure
    .input(
      v.object({
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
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
                  label: v.pipe(
                    v.string(),
                    v.description('Label of external cloud info parameter.'),
                  ),
                }),
              ),
              provider: v.pipe(
                v.string(),
                v.description(
                  'Name/description of the external cloud that the driver represents.\n',
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4DriversDriverIdVerify: t.procedure
    .input(
      v.object({
        driverId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the driver.'),
        ),
        body: v.pipe(
          v.object({}),
          v.description(
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
