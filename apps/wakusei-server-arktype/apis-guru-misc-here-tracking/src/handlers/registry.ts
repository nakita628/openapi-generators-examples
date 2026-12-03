import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRegistryV2DevicesDeviceOrExternalId = os
  .route({
    method: 'GET',
    path: '/registry/v2/devices/{deviceOrExternalId}',
    tags: ['Registry'],
    summary: 'Gets the trackingId for a device',
    description: 'Gets the `trackingId` for a claimed device by its `deviceId`.\n',
    successDescription: 'Successful',
  })
  .input(
    type({
      deviceOrExternalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Device ID of a provisioned device'),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .output(
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRegistryV2DevicesDeviceOrExternalId = os
  .route({
    method: 'PUT',
    path: '/registry/v2/devices/{deviceOrExternalId}',
    tags: ['Registry'],
    summary: 'Claims a device',
    description:
      "Claims a device, associating a device to a user account.\nThe user who claimed a device is the device owner,\nwhich is different from the device vendor.\n\nUnclaimed devices cannot login or send any data to HERE Tracking.\nA claimed device data is stored in HERE Tracking and is available to the\ndevice owner's project, which the device has been claimed to.\n\nWhen a device is claimed, it gets assigned a `trackingId`.\nThis is a unique ID associated with the device data in HERE Tracking.\n\n`trackingId` is different from the `deviceId`.\nThe `deviceId` is permanently associated with the hardware, while the `trackingId`\nis associated with the device data.\nIf the device is later sold or transferred, the `deviceId` remains the same but the\n`trackingId` changes in case the device is reclaimed.\nThis way the new owner cannot access the old data.\n\nIf the user is a member of multiple projects, the target project ID needs to be\nspecified in the `projectId` query parameter (note that this is different from the `appId`).\n\nOnly users with a valid HERE Tracking license are authorized to claim\nnew devices. Claimed devices are associated with the owner\napplication ID, and the total device count is kept up-to-date for billing purposes.\n",
    successDescription: 'Already claimed by the same user',
  })
  .input(
    type({
      deviceOrExternalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Device ID of a provisioned device'),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'ownerAppId?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .describe(
          "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
        ),
    }),
  )
  .output(
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegistryV2DevicesDeviceOrExternalId = os
  .route({
    method: 'DELETE',
    path: '/registry/v2/devices/{deviceOrExternalId}',
    tags: ['Registry'],
    summary: 'Deactivates a device.',
    description:
      'Deactivates a provisioned device.\nThis operation will deactivate the device license (`deviceId` and `deviceSecret`).\nDeactivated devices cannot be claimed anymore.\n\nNOTE: The device must be unclaimed before it can be deactivated.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    type({
      deviceOrExternalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Device ID of a provisioned device'),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2Health = os
  .route({
    method: 'GET',
    path: '/registry/v2/health',
    tags: ['Registry'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2Licenses = os
  .route({
    method: 'GET',
    path: '/registry/v2/licenses',
    tags: ['Registry'],
    summary: 'Gets a list user projects along with the license information',
    description:
      'Gets a list of projects the user is a member of, along with the license information details for each project.\n',
    successDescription: 'Successful',
  })
  .input(
    type({
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Start of returned block from a list. Default 0.'),
      'endIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('End of returned block from a list. Default 100.'),
      'projectIds?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                    ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 20'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            )
            .describe('Project id list'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'projectTypes?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'").describe('Project type'),
          type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'").describe(
                    'Project type',
                  ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 4'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            )
            .describe('Project types array'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(
    type({
      end: type('number.integer >= 0').describe('End of returned block from a list. Default 100.'),
      licenses: type(
        type({
          'appId?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .describe('A project application id.'),
          'expired?': type('boolean').describe('True if a license has expired.'),
          'expiryDate?': type('string').describe('A license expiration date.'),
          'features?': type('string[]').describe('Features supported by the license plan.'),
          'projectDescription?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
            .describe('Project description'),
          'projectHrn?': type('string')
            .and(/^hrn:here.*$/)
            .describe('Project HRN'),
          'projectId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          'projectName?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Project name'),
          'quota?': type({
            'provisioning?': type('number').describe(
              'The number of devices that can still be provisioned.',
            ),
          }),
          'realm?': type('string').describe('Platform application realm.'),
          'type?': type("'evaluation' | 'commercial' | 'platformApp' | 'platform'").describe(
            'A license type.',
          ),
        }),
      )
        .array()
        .describe('Developer plan licenses for HERE Tracking'),
      start: type('number.integer >= 0').describe(
        'Start of returned block from a list. Default 0.',
      ),
      total: type('number.integer >= 0').describe(
        'Total number of elements that can be received with current query.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2Version = os
  .route({
    method: 'GET',
    path: '/registry/v2/version',
    tags: ['Registry'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2AppIdDevices = os
  .route({
    method: 'GET',
    path: '/registry/v2/{appId}/devices',
    tags: ['Registry'],
    summary: 'Lists all the devices provisioned by a user',
    description: 'Lists all the devices provisioned by a user project identified by the `appId`.\n',
    successDescription: 'Success\n',
  })
  .input(
    type({
      appId: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'pageToken?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type(
      type({
        'count?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The number of items in the response.',
        ),
        'pageToken?': type('string').describe(
          'A token that can be used to retrieve the next page of the response.',
        ),
      }),
    ).and(
      type({
        data: type(
          type({
            'appId?': type('string').describe(
              'Virtual device application ID, only present when the device is virtual',
            ),
            deviceId: type('string').describe('The provisioned device ID'),
            'externalId?': type('string').describe(
              'Virtual device external ID, only present when the device is virtual',
            ),
            timestamp: type('number.integer').describe(
              'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
            ),
            '+': 'reject',
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistryV2AppIdDevices = os
  .route({
    method: 'POST',
    path: '/registry/v2/{appId}/devices',
    tags: ['Registry'],
    summary: 'Creates licenses for multiple devices',
    description:
      "Starts a batch job to create licenses for either physical devices or\nvirtual devices. Virtual devices are meant for cloud-to-cloud use case.\n\nA physical device license is a `deviceId` and `deviceSecret` credential pair. The batch\njob creates a number of physical device licenses specified by the `count`\nparameter in the request body.\nThe response contains an array of `deviceId` and `deviceSecret` pairs.\n\nVirtual devices are identified with an external device ID and the requestor's\nproject `appId`. The virtual device external ID is application-specific\nand the user is free to allocate it as user finds suitable.\nThe external IDs for the virtual devices to be created are specified\nin the `devices` array in request body. For virtual devices\nthe response contains only an array of `deviceId`s, but no `deviceSecret`s.\n\nThe `autoclaim` parameter can only be used when creating virtual devices.\nIf `autoclaim`=`true`, the created virtual devices are immediately claimed\nby the requesting user account. In this case the response contains also\ntracking IDs for the claimed devices.\n",
    successStatus: 202,
    successDescription:
      'Accepted\n\nThe batch job started successfully. Use the `/registry/v2/{jobId}/status` endpoint to\ncheck the job progess. After the job completes, use the `/registry/v2/{jobId}/results`\nendpoint to get the device licenses.\n',
  })
  .input(
    type({
      appId: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'autoclaim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      jobId: type('string.uuid').describe(
        'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2AppIdLicenseCount = os
  .route({
    method: 'GET',
    path: '/registry/v2/{appId}/licenseCount',
    tags: ['Registry'],
    summary: 'Gets a number of device licenses provisioned by a user',
    description:
      'Gets a number of provisioned device licenses for a user project identified by the `appId`.\n',
    successDescription: 'Successful',
  })
  .input(
    type({
      appId: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .output(
    type({
      count: type('number >= 0').describe(
        'The number of created device licenses for given `appId`',
      ),
      updatedAt: type('string').describe('Timestamp of the last `count` update'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistryV2AppIdOneDevice = os
  .route({
    method: 'POST',
    path: '/registry/v2/{appId}/one-device',
    tags: ['Registry'],
    summary: 'Creates a license for a single physical device',
    description:
      'Device license is a `deviceId` and `deviceSecret` credential pair.\nThe created credentials will be returned in the response body.\n\nIf `autoclaim` query parameter is set to `true`, the created device will also be claimed by the same user account.\n',
    successStatus: 201,
    successDescription: 'Successful',
  })
  .input(
    type({
      appId: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'autoclaim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      deviceId: type('string').describe('A newly created device ID.'),
      'deviceSecret?': type('string').describe(
        'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      ),
      'trackingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      '+': 'reject',
    }).describe('A JSON object containing the newly created device credentials'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2JobIdResults = os
  .route({
    method: 'GET',
    path: '/registry/v2/{jobId}/results',
    tags: ['Registry'],
    summary: 'Gets the multiple device license request job results',
    description:
      'Gets results of a previously created multiple device license request batch job upon its successful completion.\n',
    successDescription:
      'Successful.\nThe response body contains an array of newly created device licenses.\n',
  })
  .input(
    type({
      jobId: type('string.uuid'),
      'pageToken?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type(
      type({
        'count?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The number of items in the response.',
        ),
        'pageToken?': type('string').describe(
          'A token that can be used to retrieve the next page of the response.',
        ),
      }),
    ).and(
      type({
        'data?': type(
          type({
            deviceId: type('string').describe(
              'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            ),
            'deviceSecret?': type('string').describe(
              'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            ),
            'externalId?': type('string').describe(
              'Virtual device external ID, only present when provisioning virtual devices.',
            ),
            'trackingId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            '+': 'reject',
          }).describe('A JSON object containing the newly created device credentials'),
        ).array(),
        'errors?': type(
          type({
            'error?': type({
              code: type('number.integer').describe('An HTTP status code'),
              'details?': type('unknown').describe(
                'An optional object containing more information about the error',
              ),
              error: type('string').describe('An HTTP error description'),
              id: type('string.uuid').describe(
                'An error ID that allows you to trace the error details',
              ),
              'message?': type('string').describe('Descriptive text that explains the error'),
            }),
            'id?': type('string').describe('ID for the device to which error occurred'),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2JobIdStatus = os
  .route({
    method: 'GET',
    path: '/registry/v2/{jobId}/status',
    tags: ['Registry'],
    summary: 'Gets the multiple device license request job status',
    description:
      'Checks the progress of a previously created multiple device license request batch job.\n',
    successDescription: 'Successful',
  })
  .input(type({ jobId: type('string.uuid') }))
  .output(
    type({
      percent: type('number >= 0 & number <= 100').describe(
        'The percentage of the job that was completed at the time of the request.',
      ),
      status: type("'started' | 'complete'").describe(
        'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistryV2TrackingId = os
  .route({
    method: 'GET',
    path: '/registry/v2/{trackingId}',
    tags: ['Registry'],
    summary: 'Gets the deviceId',
    description: 'Gets the `deviceId` of a claimed device by its `trackingId`.\n',
    successDescription: 'Successful',
  })
  .input(
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .output(
    type({
      'deviceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Device ID of a provisioned device'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegistryV2TrackingId = os
  .route({
    method: 'DELETE',
    path: '/registry/v2/{trackingId}',
    tags: ['Registry'],
    summary: 'Unclaims a device',
    description:
      'Unclaims a device removing the ownership association between the user and the device. The device data will no longer be accessible to the user. The device can then be reclaimed by a different or the same user.',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistryV4ResourcesResourceTypeFind = os
  .route({
    method: 'POST',
    path: '/registry/v4/resources/{resourceType}/find',
    tags: ['Registry'],
    summary: 'Gets all resources of a resource type',
    description: 'Gets all resources of the resource type `resourceType`.\n',
    successDescription: 'Successful.\nThe resources were successfully retrieved.\n',
  })
  .input(
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      filters: type(
        type(
          type(type({ key: "'onlyShipments' | 'onlyShipmentPlans'", '+': 'reject' })).or(
            type({
              key: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('aliasType|labelKey'),
              storage: "'aliases' | 'labels'",
              value: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('value with wildcards'),
              '+': 'reject',
            }),
          ),
        ).array(),
      ).and(type('1 <= unknown[] <= 10')),
    }),
  )
  .output(
    type({
      count: type('number.integer').describe('number of items returned in the response'),
      items: type(type({ resourceId: 'string' }).describe('matching resource id'))
        .array()
        .describe('Array of matching resource ids'),
      limit: type('number.integer').describe('number of items as specified in request'),
      'nextPageToken?': type('string').describe('token to fetch the next page'),
      total: type('number.integer').describe(
        'total number of items at the moment when the first page was requested',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
