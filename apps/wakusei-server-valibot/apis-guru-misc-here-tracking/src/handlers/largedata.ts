import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLargedataV4 = os
  .route({
    method: 'POST',
    path: '/largedata/v4',
    tags: ['Largedata'],
    summary: 'Creates a new data upload',
    description:
      'Creates a new multipart large data upload.  Response contains `dataId`, which is the created large data object identifier.\n',
    successDescription: 'Success\n',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('Large data object description'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Large data object name'),
          ),
        }),
      ),
      v.description('Data upload creation request'),
      v.metadata({
        examples: [{ description: 'Description for my large data', name: 'My large data' }],
      }),
    ),
  )
  .output(
    v.pipe(
      v.object({
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
      }),
      v.description('Response to data upload creation request'),
      v.metadata({ examples: [{ dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DevicesTrackingIdMetadata = os
  .route({
    method: 'GET',
    path: '/largedata/v4/devices/{trackingId}/metadata',
    tags: ['Largedata'],
    summary: 'Gets metadata listing for all large data for a device',
    description: 'Gets metadata listing for all large data objects for a given device.\n',
    successDescription: 'Success\n',
  })
  .input(
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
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
        v.pipe(
          v.object({
            completedAt: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Time when data upload was completed'),
              ),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time when data upload was created'),
            ),
            dataId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Large data object identifier'),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
                v.description('Large data object description'),
              ),
            ),
            name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Large data object name'),
              ),
            ),
            numberOfParts: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of parts'),
            ),
            size: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Total size of the data in bytes'),
              ),
            ),
            status: v.pipe(
              v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
              v.description('State of the data upload'),
            ),
            trackingId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('ID of the device that produced this data'),
            ),
          }),
          v.description('Metadata for a large data object'),
          v.metadata({
            examples: [
              {
                completedAt: '2021-05-28T12:10:00Z',
                createdAt: '2021-05-28T11:40:00Z',
                dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
                description: 'Description for my large data',
                name: 'My large data',
                numberOfParts: 5,
                size: 10000,
                status: 'completed',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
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

export const getLargedataV4Health = os
  .route({
    method: 'GET',
    path: '/largedata/v4/health',
    tags: ['Largedata'],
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

export const getLargedataV4Version = os
  .route({
    method: 'GET',
    path: '/largedata/v4/version',
    tags: ['Largedata'],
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

export const postLargedataV4DataId = os
  .route({
    method: 'POST',
    path: '/largedata/v4/{dataId}',
    tags: ['Largedata'],
    summary: 'Completes data upload',
    description:
      'After all parts have been uploaded, this operation completes the upload.\n\nWhen the upload has been completed, it is no longer possible to upload\nnew parts to it but the uploaded data can be downloaded.\n\nThis request has an optional `abort` query\nparameter (the default value is `false`) for aborting the upload instead\nof successfully completing it. If the upload is aborted, all of its\nparts and data are removed from HERE Tracking.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    v.object({
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
      abort: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Flag telling if the data upload should be aborted'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLargedataV4DataId = os
  .route({
    method: 'DELETE',
    path: '/largedata/v4/{dataId}',
    tags: ['Largedata'],
    summary: 'Deletes large data',
    description: 'Deletes large data object.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    v.object({
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DataIdData = os
  .route({
    method: 'GET',
    path: '/largedata/v4/{dataId}/data',
    tags: ['Largedata'],
    summary: 'Gets large data object',
    description:
      'Downloads a part of large data.\n\nThe data to be downloaded is identified with `dataId`. \n`offset` query paremeter specifies the first byte of the data,\nand `count` indicates how many bytes of the data is to be downloaded\nstarting from and including the `offset`. The default value for `offset`\nis zero and the for `count` it is the total size of the data.\n\nThe size of one downloaded data part must be between 1 byte and 10 MB.\n',
    successDescription: 'Success\n',
  })
  .input(
    v.object({
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description('Byte offset to the data to be downloaded (inclusive, starts at zero)'),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10485760 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10485760),
          ),
          v.description('Number of bytes of the data to download'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DataIdMetadata = os
  .route({
    method: 'GET',
    path: '/largedata/v4/{dataId}/metadata',
    tags: ['Largedata'],
    summary: 'Gets metadata for a large data object',
    description: 'Gets metadata for a large data object.\n',
    successDescription: 'Success\n',
  })
  .input(
    v.object({
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        completedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time when data upload was completed'),
          ),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when data upload was created'),
        ),
        dataId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Large data object identifier'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('Large data object description'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Large data object name'),
          ),
        ),
        numberOfParts: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of parts')),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Total size of the data in bytes'),
          ),
        ),
        status: v.pipe(
          v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
          v.description('State of the data upload'),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('ID of the device that produced this data'),
        ),
      }),
      v.description('Metadata for a large data object'),
      v.metadata({
        examples: [
          {
            completedAt: '2021-05-28T12:10:00Z',
            createdAt: '2021-05-28T11:40:00Z',
            dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
            description: 'Description for my large data',
            name: 'My large data',
            numberOfParts: 5,
            size: 10000,
            status: 'completed',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DataIdParts = os
  .route({
    method: 'GET',
    path: '/largedata/v4/{dataId}/parts',
    tags: ['Largedata'],
    summary: 'Gets parts information listing for a large data object',
    description: 'Gets information about uploaded parts for a large data object.\n',
    successDescription: 'Success\n',
  })
  .input(
    v.object({
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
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
        v.pipe(
          v.partial(
            v.object({
              md5: v.pipe(
                v.pipe(v.string(), v.codePoints(32)),
                v.description('MD5 digest of the data (hexadecimal representation)'),
              ),
              partNumber: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
                v.description('Part number for a large data object'),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Part size in bytes'),
              ),
              status: v.pipe(
                v.picklist(['pending', 'ongoing', 'completed', 'failed']),
                v.description('State of the data part upload'),
              ),
            }),
          ),
          v.description('Information about uploaded part'),
          v.metadata({
            examples: [
              {
                md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
                partNumber: 1,
                size: 1,
                status: 'completed',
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

export const putLargedataV4DataIdPartsPartNumber = os
  .route({
    method: 'PUT',
    path: '/largedata/v4/{dataId}/parts/{partNumber}',
    tags: ['Largedata'],
    summary: 'Uploads a part of a large data',
    description:
      'Uploads a part of large data. The part is identified with `dataId` and a part number.\n\nPart upload has the following limits:\n* The part numbers must start from 1, be no greater than 10000 and be consecutive.\n* The size of one uploaded data part must be between 1 byte and 1 MB.\n* Parts re-uploaded with the same `partNumber` are overridden.\n* Only `application/octet-stream` Content-Type is supported.\n\nParts can be uploaded in any order, the `partNumber` determines their\nposition in the total data.\n\nThe optional `md5` query parameter can be used to provide the MD5\ndigest for the uploaded data part. If it is specified and does not match\nto the received data, HERE Tracking returns HTTP status 400.\n\nIf the data upload is still in ***preparing*** state, HERE Tracking\nreturns HTTP status 409.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    v.object({
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
      partNumber: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        v.description('Part number for a large data object'),
      ),
      md5: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(32)),
          v.description('MD5 digest of the data (hexadecimal representation)'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
