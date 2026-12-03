import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      deviceOrExternalId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Device ID of a provisioned device'),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
      v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
    ),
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
    v.object({
      deviceOrExternalId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Device ID of a provisioned device'),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      ),
      ownerAppId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(8)),
          v.description(
            "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
      v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
    ),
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
    v.object({
      deviceOrExternalId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Device ID of a provisioned device'),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
  .output(
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
  )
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
    v.object({
      startIndex: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.description('Start of returned block from a list. Default 0.'),
          v.metadata({ default: 0 }),
        ),
      ),
      endIndex: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '100',
          ),
          v.description('End of returned block from a list. Default 100.'),
          v.metadata({ default: 100 }),
        ),
      ),
      projectIds: v.optional(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                  ),
                ),
              ),
              v.minLength(1),
              v.maxLength(20),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Project id list'),
          ),
        ]),
      ),
      projectTypes: v.optional(
        v.union([
          v.pipe(
            v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
            v.description('Project type'),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
                  v.description('Project type'),
                ),
              ),
              v.minLength(1),
              v.maxLength(4),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Project types array'),
          ),
        ]),
      ),
    }),
  )
  .output(
    v.object({
      end: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
        v.description('End of returned block from a list. Default 100.'),
      ),
      licenses: v.pipe(
        v.array(
          v.partial(
            v.object({
              appId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(8)),
                v.description('A project application id.'),
              ),
              expired: v.pipe(v.boolean(), v.description('True if a license has expired.')),
              expiryDate: v.pipe(v.string(), v.description('A license expiration date.')),
              features: v.pipe(
                v.array(v.string()),
                v.description('Features supported by the license plan.'),
              ),
              projectDescription: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
                v.description('Project description'),
              ),
              projectHrn: v.pipe(
                v.pipe(v.string(), v.regex(/^hrn:here.*$/)),
                v.description('Project HRN'),
              ),
              projectId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                ),
              ),
              projectName: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Project name'),
              ),
              quota: v.partial(
                v.object({
                  provisioning: v.pipe(
                    v.number(),
                    v.description('The number of devices that can still be provisioned.'),
                  ),
                }),
              ),
              realm: v.pipe(v.string(), v.description('Platform application realm.')),
              type: v.pipe(
                v.picklist(['evaluation', 'commercial', 'platformApp', 'platform']),
                v.description('A license type.'),
              ),
            }),
          ),
        ),
        v.description('Developer plan licenses for HERE Tracking'),
      ),
      start: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        v.description('Start of returned block from a list. Default 0.'),
      ),
      total: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        v.description('Total number of elements that can be received with current query.'),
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
    v.pipe(
      v.any(),
      v.description(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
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
    v.object({
      appId: v.pipe(v.string(), v.minCodePoints(8)),
      pageToken: v.optional(v.string()),
      count: v.optional(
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
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.object({
          data: v.array(
            v.strictObject({
              appId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Virtual device application ID, only present when the device is virtual',
                  ),
                ),
              ),
              deviceId: v.pipe(v.string(), v.description('The provisioned device ID')),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Virtual device external ID, only present when the device is virtual',
                  ),
                ),
              ),
              timestamp: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                ),
              ),
            }),
          ),
        }),
      ]),
      v.metadata({
        examples: [
          {
            count: 2,
            data: [
              { deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456', timestamp: 1548143359339 },
              {
                appId: 'jJHUjhytyGJHJFtftgHG',
                deviceId: 'VRDE-40e87f34-59b9-4bd9-827f-f8ff5a8210e8',
                externalId: 'my-device-1',
                timestamp: 1548143359340,
              },
            ],
            pageToken: '027ffffea253d79fc',
          },
        ],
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
    v.object({
      appId: v.pipe(v.string(), v.minCodePoints(8)),
      autoclaim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The batch job ID, needed for subsequent requests. Valid for 24 hours.'),
        ),
      }),
      v.metadata({ examples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }] }),
    ),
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
  .input(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))
  .output(
    v.pipe(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The number of created device licenses for given `appId`'),
        ),
        updatedAt: v.pipe(v.string(), v.description('Timestamp of the last `count` update')),
      }),
      v.metadata({ examples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }] }),
    ),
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
    v.object({
      appId: v.pipe(v.string(), v.minCodePoints(8)),
      autoclaim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        deviceId: v.pipe(v.string(), v.description('A newly created device ID.')),
        deviceSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            ),
          ),
        ),
        trackingId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        ),
      }),
      v.description('A JSON object containing the newly created device credentials'),
      v.metadata({
        examples: [
          {
            deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
            deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
            trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
          },
        ],
      }),
    ),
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
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pageToken: v.optional(v.string()),
      count: v.optional(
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
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.pipe(
                v.strictObject({
                  deviceId: v.pipe(
                    v.string(),
                    v.description(
                      'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                    ),
                  ),
                  deviceSecret: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                      ),
                    ),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Virtual device external ID, only present when provisioning virtual devices.',
                      ),
                    ),
                  ),
                  trackingId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                      ),
                    ),
                  ),
                }),
                v.description('A JSON object containing the newly created device credentials'),
                v.metadata({
                  examples: [
                    {
                      deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                      deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                      trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                    },
                  ],
                }),
              ),
            ),
            errors: v.array(
              v.partial(
                v.object({
                  error: v.pipe(
                    v.object({
                      code: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('An HTTP status code'),
                      ),
                      details: v.optional(
                        v.pipe(
                          v.any(),
                          v.description(
                            'An optional object containing more information about the error',
                          ),
                        ),
                      ),
                      error: v.pipe(v.string(), v.description('An HTTP error description')),
                      id: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('An error ID that allows you to trace the error details'),
                      ),
                      message: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Descriptive text that explains the error'),
                        ),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        [
                          {
                            code: 401,
                            details: { hereErrorCode: 401306 },
                            error: 'Unauthorized',
                            id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                            message:
                              'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                          },
                        ],
                      ],
                    }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('ID for the device to which error occurred'),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
      v.metadata({
        examples: [
          {
            count: 3,
            data: [
              {
                deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456',
                deviceSecret: 'qerjpsdujnewppqnqefvli',
              },
              {
                deviceId: 'c6a22c91-c185-474c-9970-5eea445d92ac',
                deviceSecret: 'xvbnm,do0e,md;ffgdsle,d',
              },
            ],
            errors: [
              {
                error: {
                  code: 500,
                  error: 'Internal Server Error',
                  id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                },
                id: 'my-device',
              },
            ],
            pageToken: '027ffffea253d79fc',
          },
        ],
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
  .input(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        percent: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('The percentage of the job that was completed at the time of the request.'),
        ),
        status: v.pipe(
          v.picklist(['started', 'complete']),
          v.description(
            'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
          ),
        ),
      }),
      v.metadata({ examples: [{ percent: 10, status: 'started' }] }),
    ),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
    }),
  )
  .output(
    v.partial(
      v.object({
        deviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
      }),
    ),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      resourceType: v.picklist([
        'device',
        'geofence',
        'location',
        'rule',
        'sensorRule',
        'shipment',
      ]),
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
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      ),
      filters: v.pipe(
        v.array(
          v.union([
            v.strictObject({ key: v.picklist(['onlyShipments', 'onlyShipmentPlans']) }),
            v.strictObject({
              key: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('aliasType|labelKey'),
              ),
              storage: v.picklist(['aliases', 'labels']),
              value: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('value with wildcards'),
              ),
            }),
          ]),
        ),
        v.minLength(1),
        v.maxLength(10),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('number of items returned in the response'),
        ),
        items: v.pipe(
          v.array(
            v.pipe(v.object({ resourceId: v.string() }), v.description('matching resource id')),
          ),
          v.description('Array of matching resource ids'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('token to fetch the next page')),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('total number of items at the moment when the first page was requested'),
        ),
      }),
      v.metadata({
        examples: [
          {
            count: 3,
            items: [
              { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943de9' },
              { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df0' },
              { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df1' },
            ],
            limit: 3,
            nextPageToken: 'skjfgWOF7162712JHAIW8FYBCASK!/EUQHSDkuhedf',
            total: 10,
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
