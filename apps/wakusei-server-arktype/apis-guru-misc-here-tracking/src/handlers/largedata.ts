import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Large data object description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Large data object name'),
    }).describe('Data upload creation request'),
  )
  .output(
    type({
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
    }).describe('Response to data upload creation request'),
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
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      count: type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      items: type(
        type({
          'completedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time when data upload was completed'),
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time when data upload was created'),
          dataId: type('string')
            .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Large data object identifier'),
          'description?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Large data object description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Large data object name'),
          numberOfParts: type('number.integer').describe('Number of parts'),
          'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
          status: type("'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'").describe(
            'State of the data upload',
          ),
          trackingId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('ID of the device that produced this data'),
        }).describe('Metadata for a large data object'),
      ).array(),
      limit: type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      '+': 'reject',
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
  .output(type({ 'message?': type('string').describe('Health status') }))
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
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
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
    type({
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
      'abort?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Flag telling if the data upload should be aborted'),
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
    type({
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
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
    type({
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Byte offset to the data to be downloaded (inclusive, starts at zero)'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10485760')
        .describe('Number of bytes of the data to download'),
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
    type({
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
    }),
  )
  .output(
    type({
      'completedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Time when data upload was completed'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Time when data upload was created'),
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Large data object description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Large data object name'),
      numberOfParts: type('number.integer').describe('Number of parts'),
      'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
      status: type("'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'").describe(
        'State of the data upload',
      ),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('ID of the device that produced this data'),
    }).describe('Metadata for a large data object'),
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
    type({
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      count: type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      items: type(
        type({
          'md5?': type('string')
            .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
            .describe('MD5 digest of the data (hexadecimal representation)'),
          'partNumber?': type('number.integer >= 1 & number.integer <= 10000').describe(
            'Part number for a large data object',
          ),
          'size?': type('number.integer >= 0').describe('Part size in bytes'),
          'status?': type("'pending' | 'ongoing' | 'completed' | 'failed'").describe(
            'State of the data part upload',
          ),
        }).describe('Information about uploaded part'),
      ).array(),
      limit: type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      '+': 'reject',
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
    type({
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
      partNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000')
        .describe('Part number for a large data object'),
      'md5?': type('string')
        .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
        .describe('MD5 digest of the data (hexadecimal representation)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
