import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InstallIDSchema,
  LicenseRequestSchema,
  LicenseSchema,
  LicenseSummarySchema,
  LicenseUserCountsSchema,
  PaginatedLicenseListSchema,
  UsedBySchema,
} from '../components'

export const getEnterpriseLicense = os
  .route({
    method: 'GET',
    path: '/enterprise/license/',
    tags: ['enterprise'],
    description: 'License Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedLicenseListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseLicense = os
  .route({
    method: 'POST',
    path: '/enterprise/license/',
    tags: ['enterprise'],
    description: 'License Viewset',
    successStatus: 201,
  })
  .input(LicenseRequestSchema)
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseLicenseLicenseUuid = os
  .route({
    method: 'GET',
    path: '/enterprise/license/{license_uuid}/',
    tags: ['enterprise'],
    description: 'License Viewset',
  })
  .input(type({ license_uuid: type('string.uuid') }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnterpriseLicenseLicenseUuid = os
  .route({
    method: 'PUT',
    path: '/enterprise/license/{license_uuid}/',
    tags: ['enterprise'],
    description: 'License Viewset',
  })
  .input(
    type({
      license_uuid: type('string.uuid'),
      key: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnterpriseLicenseLicenseUuid = os
  .route({
    method: 'DELETE',
    path: '/enterprise/license/{license_uuid}/',
    tags: ['enterprise'],
    description: 'License Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ license_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnterpriseLicenseLicenseUuid = os
  .route({
    method: 'PATCH',
    path: '/enterprise/license/{license_uuid}/',
    tags: ['enterprise'],
    description: 'License Viewset',
  })
  .input(
    type({
      license_uuid: type('string.uuid'),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseLicenseLicenseUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/enterprise/license/{license_uuid}/used_by/',
    tags: ['enterprise'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ license_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseLicenseInstallId = os
  .route({
    method: 'GET',
    path: '/enterprise/license/install_id/',
    tags: ['enterprise'],
    description: 'Get install_id',
  })
  .output(InstallIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseLicenseSummary = os
  .route({
    method: 'GET',
    path: '/enterprise/license/summary/',
    tags: ['enterprise'],
    description: 'Get the total license status',
  })
  .input(
    type({
      'cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(LicenseSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseLicenseUserCounts = os
  .route({
    method: 'GET',
    path: '/enterprise/license/user_counts/',
    tags: ['enterprise'],
    description:
      'Get active user totals and counts for relative or absolute date ranges.\n\nAt least one positive relative count step or a complete absolute range is required.\nRelative and absolute ranges may be combined. Range starts are inclusive and ends are\nexclusive. Counts include currently active, non-anonymous accounts.',
  })
  .input(
    type({
      'count_steps?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        ).and(type('unknown[] <= 20')),
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(LicenseUserCountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
