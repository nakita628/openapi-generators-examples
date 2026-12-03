import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
} from '../components'

export const getQueryImagesByPackage = os
  .route({
    method: 'GET',
    path: '/query/images/by_package',
    tags: ['Query'],
    summary: 'List of images containing given package',
    description: 'Filterable query interface to search for images containing specified package',
    successDescription: 'Image listing',
  })
  .input(
    z.object({
      name: z.string(),
      package_type: z.string().exactOptional(),
      version: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedImageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryImagesByVulnerability = os
  .route({
    method: 'GET',
    path: '/query/images/by_vulnerability',
    tags: ['Query'],
    summary: 'List images vulnerable to the specific vulnerability ID.',
    description:
      'Returns a listing of images and their respective packages vulnerable to the given vulnerability ID',
    successDescription: 'Image lookup success',
  })
  .input(
    z.object({
      vulnerability_id: z.string(),
      namespace: z.string().exactOptional(),
      affected_package: z.string().exactOptional(),
      severity: z
        .enum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'])
        .exactOptional(),
      vendor_only: z.stringbool().default(true).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedVulnerableImageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryVulnerabilities = os
  .route({
    method: 'GET',
    path: '/query/vulnerabilities',
    tags: ['Query'],
    summary: 'Listing information about given vulnerability',
    description:
      'List (w/filters) vulnerability records known by the system, with affected packages information if present',
    successDescription: 'Vulnerability listing paginated',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      affected_package: z.string().exactOptional(),
      affected_package_version: z.string().exactOptional(),
      page: z.string().default('1').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      namespace: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedVulnerabilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
