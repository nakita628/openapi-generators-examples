import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ license_uuid: z.uuid() }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnterpriseLicenseLicenseUuid = os
  .route({
    method: 'PUT',
    path: '/enterprise/license/{license_uuid}/',
    tags: ['enterprise'],
    description: 'License Viewset',
  })
  .input(z.object({ license_uuid: z.uuid(), key: z.string().min(1) }))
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
  .input(z.object({ license_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnterpriseLicenseLicenseUuid = os
  .route({
    method: 'PATCH',
    path: '/enterprise/license/{license_uuid}/',
    tags: ['enterprise'],
    description: 'License Viewset',
  })
  .input(z.object({ license_uuid: z.uuid(), key: z.string().min(1).exactOptional() }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseLicenseLicenseUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/enterprise/license/{license_uuid}/used_by/',
    tags: ['enterprise'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ license_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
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
  .input(z.object({ cached: z.stringbool().default(true).exactOptional() }))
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
    z.object({
      count_steps: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1)).max(20),
        )
        .exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(LicenseUserCountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
