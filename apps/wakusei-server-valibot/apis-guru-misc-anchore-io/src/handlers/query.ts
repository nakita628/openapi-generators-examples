import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.string(),
      package_type: v.optional(v.string()),
      version: v.optional(v.string()),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      vulnerability_id: v.string(),
      namespace: v.optional(v.string()),
      affected_package: v.optional(v.string()),
      severity: v.optional(
        v.picklist(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']),
      ),
      vendor_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      affected_package: v.optional(v.string()),
      affected_package_version: v.optional(v.string()),
      page: v.optional(v.optional(v.string(), '1')),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      namespace: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(PaginatedVulnerabilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
