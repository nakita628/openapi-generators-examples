import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BindDeviceToGatewayResponseSchema,
  DeviceConfigSchema,
  DeviceCredentialSchema,
  DeviceRegistrySchema,
  DeviceSchema,
  DeviceStateSchema,
  EmptySchema,
  EventNotificationConfigSchema,
  GatewayConfigSchema,
  GetPolicyOptionsSchema,
  HttpConfigSchema,
  ListDeviceConfigVersionsResponseSchema,
  ListDeviceRegistriesResponseSchema,
  ListDeviceStatesResponseSchema,
  ListDevicesResponseSchema,
  MqttConfigSchema,
  PolicySchema,
  RegistryCredentialSchema,
  SendCommandToDeviceResponseSchema,
  StateNotificationConfigSchema,
  StatusSchema,
  TestIamPermissionsResponseSchema,
  UnbindDeviceFromGatewayResponseSchema,
} from '../components'

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Gets details about a device.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fieldMask?': type('string'),
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Deletes a device.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Updates a device.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'blocked?': type('boolean').describe(
        'If a device is blocked, connections or requests from this device will fail. Can be used to temporarily prevent the device from connecting if, for example, the sensor is generating bad data and needs maintenance.',
      ),
      'config?': DeviceConfigSchema,
      'credentials?': type(DeviceCredentialSchema)
        .array()
        .describe(
          'The credentials used to authenticate this device. To allow credential rotation without interruption, multiple device credentials can be bound to this device. No more than 3 credentials can be bound to a single device at a time. When new credentials are added to a device, they are verified against the registry credentials. For details, see the description of the `DeviceRegistry.credentials` field.',
        ),
      'gatewayConfig?': GatewayConfigSchema,
      'id?': type('string').describe(
        'The user-defined device identifier. The device ID must be unique within a device registry.',
      ),
      'lastConfigAckTime?': type('string').describe(
        '[Output only] The last time a cloud-to-device config version acknowledgment was received from the device. This field is only for configurations sent through MQTT.',
      ),
      'lastConfigSendTime?': type('string').describe(
        '[Output only] The last time a cloud-to-device config version was sent to the device.',
      ),
      'lastErrorStatus?': StatusSchema,
      'lastErrorTime?': type('string').describe(
        "[Output only] The time the most recent error occurred, such as a failure to publish to Cloud Pub/Sub. This field is the timestamp of 'last_error_status'.",
      ),
      'lastEventTime?': type('string').describe(
        '[Output only] The last time a telemetry event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      ),
      'lastHeartbeatTime?': type('string').describe(
        '[Output only] The last time an MQTT `PINGREQ` was received. This field applies only to devices connecting through MQTT. MQTT clients usually only send `PINGREQ` messages if the connection is idle, and no other messages have been sent. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      ),
      'lastStateTime?': type('string').describe(
        '[Output only] The last time a state event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      ),
      'logLevel?': type("'LOG_LEVEL_UNSPECIFIED' | 'NONE' | 'ERROR' | 'INFO' | 'DEBUG'").describe(
        '**Beta Feature** The logging verbosity for device activity. If unspecified, DeviceRegistry.log_level will be used.',
      ),
      'metadata?': type({ '[string]': 'string' }).describe(
        'The metadata key-value pairs assigned to the device. This metadata is not interpreted or indexed by Cloud IoT Core. It can be used to add contextual information for the device. Keys must conform to the regular expression a-zA-Z+ and be less than 128 bytes in length. Values are free-form strings. Each value must be less than or equal to 32 KB in size. The total size of all keys and values must be less than 256 KB, and the maximum number of key-value pairs is 500.',
      ),
      'numId?': type('string').describe(
        '[Output only] A server-defined unique numeric ID for the device. This is a more compact way to identify devices, and it is globally unique.',
      ),
      'state?': DeviceStateSchema,
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameConfigVersions = os
  .route({
    method: 'GET',
    path: '/v1/{name}/configVersions',
    tags: ['projects'],
    description:
      'Lists the last few versions of the device configuration in descending order (i.e.: newest first).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'numVersions?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListDeviceConfigVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameStates = os
  .route({
    method: 'GET',
    path: '/v1/{name}/states',
    tags: ['projects'],
    description:
      'Lists the last few versions of the device state in descending order (i.e.: newest first).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'numStates?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListDeviceStatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameModifyCloudToDeviceConfig = os
  .route({
    method: 'POST',
    path: '/v1/{name}:modifyCloudToDeviceConfig',
    tags: ['projects'],
    description:
      'Modifies the configuration for the device, which is eventually sent from the Cloud IoT Core servers. Returns the modified configuration version and its metadata.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'binaryData?': type('string').describe('Required. The configuration data for the device.'),
      'versionToUpdate?': type('string').describe(
        'The version number to update. If this value is zero, it will not check the version number of the server and will always update the current version; otherwise, this update will fail if the version number found on the server does not match this version number. This is used to support multiple simultaneous updates without losing data.',
      ),
    }),
  )
  .output(DeviceConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameSendCommandToDevice = os
  .route({
    method: 'POST',
    path: '/v1/{name}:sendCommandToDevice',
    tags: ['projects'],
    description:
      'Sends a command to the specified device. In order for a device to be able to receive commands, it must: 1) be connected to Cloud IoT Core using the MQTT protocol, and 2) be subscribed to the group of MQTT topics specified by /devices/{device-id}/commands/#. This subscription will receive commands at the top-level topic /devices/{device-id}/commands as well as commands for subfolders, like /devices/{device-id}/commands/subfolder. Note that subscribing to specific subfolders is not supported. If the command could not be delivered to the device, this method will return an error; in particular, if the device is not subscribed, this method will return FAILED_PRECONDITION. Otherwise, this method will return OK. If the subscription is QoS 1, at least once delivery will be guaranteed; for QoS 0, no acknowledgment will be expected from the device.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'binaryData?': type('string').describe('Required. The command data to send to the device.'),
      'subfolder?': type('string').describe(
        'Optional subfolder for the command. If empty, the command will be delivered to the /devices/{device-id}/commands topic, otherwise it will be delivered to the /devices/{device-id}/commands/{subfolder} topic. Multi-level subfolders are allowed. This field must not have more than 256 characters, and must not contain any MQTT wildcards ("+" or "#") or null characters.',
      ),
    }),
  )
  .output(SendCommandToDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDevices = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/devices',
    tags: ['projects'],
    description: 'List devices in a device registry.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deviceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deviceNumIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fieldMask?': type('string'),
      'gatewayListOptions.associationsDeviceId?': type('string'),
      'gatewayListOptions.associationsGatewayId?': type('string'),
      'gatewayListOptions.gatewayType?': type(
        "'GATEWAY_TYPE_UNSPECIFIED' | 'GATEWAY' | 'NON_GATEWAY'",
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDevices = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/devices',
    tags: ['projects'],
    description: 'Creates a device in a device registry.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'blocked?': type('boolean').describe(
        'If a device is blocked, connections or requests from this device will fail. Can be used to temporarily prevent the device from connecting if, for example, the sensor is generating bad data and needs maintenance.',
      ),
      'config?': DeviceConfigSchema,
      'credentials?': type(DeviceCredentialSchema)
        .array()
        .describe(
          'The credentials used to authenticate this device. To allow credential rotation without interruption, multiple device credentials can be bound to this device. No more than 3 credentials can be bound to a single device at a time. When new credentials are added to a device, they are verified against the registry credentials. For details, see the description of the `DeviceRegistry.credentials` field.',
        ),
      'gatewayConfig?': GatewayConfigSchema,
      'id?': type('string').describe(
        'The user-defined device identifier. The device ID must be unique within a device registry.',
      ),
      'lastConfigAckTime?': type('string').describe(
        '[Output only] The last time a cloud-to-device config version acknowledgment was received from the device. This field is only for configurations sent through MQTT.',
      ),
      'lastConfigSendTime?': type('string').describe(
        '[Output only] The last time a cloud-to-device config version was sent to the device.',
      ),
      'lastErrorStatus?': StatusSchema,
      'lastErrorTime?': type('string').describe(
        "[Output only] The time the most recent error occurred, such as a failure to publish to Cloud Pub/Sub. This field is the timestamp of 'last_error_status'.",
      ),
      'lastEventTime?': type('string').describe(
        '[Output only] The last time a telemetry event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      ),
      'lastHeartbeatTime?': type('string').describe(
        '[Output only] The last time an MQTT `PINGREQ` was received. This field applies only to devices connecting through MQTT. MQTT clients usually only send `PINGREQ` messages if the connection is idle, and no other messages have been sent. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      ),
      'lastStateTime?': type('string').describe(
        '[Output only] The last time a state event was received. Timestamps are periodically collected and written to storage; they may be stale by a few minutes.',
      ),
      'logLevel?': type("'LOG_LEVEL_UNSPECIFIED' | 'NONE' | 'ERROR' | 'INFO' | 'DEBUG'").describe(
        '**Beta Feature** The logging verbosity for device activity. If unspecified, DeviceRegistry.log_level will be used.',
      ),
      'metadata?': type({ '[string]': 'string' }).describe(
        'The metadata key-value pairs assigned to the device. This metadata is not interpreted or indexed by Cloud IoT Core. It can be used to add contextual information for the device. Keys must conform to the regular expression a-zA-Z+ and be less than 128 bytes in length. Values are free-form strings. Each value must be less than or equal to 32 KB in size. The total size of all keys and values must be less than 256 KB, and the maximum number of key-value pairs is 500.',
      ),
      'name?': type('string').describe(
        'The resource path name. For example, `projects/p1/locations/us-central1/registries/registry0/devices/dev0` or `projects/p1/locations/us-central1/registries/registry0/devices/{num_id}`. When `name` is populated as a response from the service, it always ends in the device numeric ID.',
      ),
      'numId?': type('string').describe(
        '[Output only] A server-defined unique numeric ID for the device. This is a more compact way to identify devices, and it is globally unique.',
      ),
      'state?': DeviceStateSchema,
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentRegistries = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/registries',
    tags: ['projects'],
    description: 'Lists device registries.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListDeviceRegistriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentRegistries = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/registries',
    tags: ['projects'],
    description: 'Creates a device registry that contains devices.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'credentials?': type(RegistryCredentialSchema)
        .array()
        .describe(
          'The credentials used to verify the device credentials. No more than 10 credentials can be bound to a single registry at a time. The verification process occurs at the time of device creation or update. If this field is empty, no verification is performed. Otherwise, the credentials of a newly created device or added credentials of an updated device should be signed with one of these registry credentials. Note, however, that existing devices will never be affected by modifications to this list of credentials: after a device has been successfully created in a registry, it should be able to connect even if its registry credentials are revoked, deleted, or modified.',
        ),
      'eventNotificationConfigs?': type(EventNotificationConfigSchema)
        .array()
        .describe(
          "The configuration for notification of telemetry events received from the device. All telemetry events that were successfully published by the device and acknowledged by Cloud IoT Core are guaranteed to be delivered to Cloud Pub/Sub. If multiple configurations match a message, only the first matching configuration is used. If you try to publish a device telemetry event using MQTT without specifying a Cloud Pub/Sub topic for the device's registry, the connection closes automatically. If you try to do so using an HTTP connection, an error is returned. Up to 10 configurations may be provided.",
        ),
      'httpConfig?': HttpConfigSchema,
      'id?': type('string').describe(
        'The identifier of this device registry. For example, `myRegistry`.',
      ),
      'logLevel?': type("'LOG_LEVEL_UNSPECIFIED' | 'NONE' | 'ERROR' | 'INFO' | 'DEBUG'").describe(
        '**Beta Feature** The default logging verbosity for activity from devices in this registry. The verbosity level can be overridden by Device.log_level.',
      ),
      'mqttConfig?': MqttConfigSchema,
      'name?': type('string').describe(
        'The resource path name. For example, `projects/example-project/locations/us-central1/registries/my-registry`.',
      ),
      'stateNotificationConfig?': StateNotificationConfigSchema,
    }),
  )
  .output(DeviceRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentBindDeviceToGateway = os
  .route({
    method: 'POST',
    path: '/v1/{parent}:bindDeviceToGateway',
    tags: ['projects'],
    description: 'Associates the device with the gateway.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deviceId?': type('string').describe(
        'Required. The device to associate with the specified gateway. The value of `device_id` can be either the device numeric ID or the user-defined device identifier.',
      ),
      'gatewayId?': type('string').describe(
        'Required. The value of `gateway_id` can be either the device numeric ID or the user-defined device identifier.',
      ),
    }),
  )
  .output(BindDeviceToGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentUnbindDeviceFromGateway = os
  .route({
    method: 'POST',
    path: '/v1/{parent}:unbindDeviceFromGateway',
    tags: ['projects'],
    description: 'Deletes the association between the device and the gateway.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deviceId?': type('string').describe(
        'Required. The device to disassociate from the specified gateway. The value of `device_id` can be either the device numeric ID or the user-defined device identifier.',
      ),
      'gatewayId?': type('string').describe(
        'Required. The value of `gateway_id` can be either the device numeric ID or the user-defined device identifier.',
      ),
    }),
  )
  .output(UnbindDeviceFromGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceGetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'options?': GetPolicyOptionsSchema,
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policy?': PolicySchema,
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
