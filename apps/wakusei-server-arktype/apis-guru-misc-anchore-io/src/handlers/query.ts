import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      name: type('string'),
      'package_type?': type('string'),
      'version?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      vulnerability_id: type('string'),
      'namespace?': type('string'),
      'affected_package?': type('string'),
      'severity?': type("'Unknown' | 'Negligible' | 'Low' | 'Medium' | 'High' | 'Critical'"),
      'vendor_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'affected_package?': type('string'),
      'affected_package_version?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'namespace?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PaginatedVulnerabilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
