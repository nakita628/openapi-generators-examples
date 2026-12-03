import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      license_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      license_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      key: v.pipe(v.string(), v.minCodePoints(1)),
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
  .input(
    v.object({
      license_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnterpriseLicenseLicenseUuid = os
  .route({
    method: 'PATCH',
    path: '/enterprise/license/{license_uuid}/',
    tags: ['enterprise'],
    description: 'License Viewset',
  })
  .input(
    v.object({
      license_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      key: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
  .input(
    v.object({
      license_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
    v.object({
      cached: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
    v.object({
      count_steps: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.maxLength(20),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(LicenseUserCountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
