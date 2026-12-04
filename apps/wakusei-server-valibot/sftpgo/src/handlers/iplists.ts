import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiResponseSchema,
  IPListEntrySchema,
  IPListModeSchema,
  IPListTypeSchema,
} from '../components'

export const getIplistsType = os
  .route({
    method: 'GET',
    path: '/iplists/{type}',
    tags: ['IP Lists'],
    summary: 'Get IP list entries',
    description: 'Returns an array with one or more IP list entry',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      type: IPListTypeSchema,
      filter: v.optional(v.string()),
      from: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
    }),
  )
  .output(v.array(IPListEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIplistsType = os
  .route({
    method: 'POST',
    path: '/iplists/{type}',
    tags: ['IP Lists'],
    summary: 'Add a new IP list entry',
    description: 'Add an IP address or a CIDR network to a supported list',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      type: IPListTypeSchema,
      ipornet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
          ),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      mode: v.optional(IPListModeSchema),
      protocols: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
          ),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('creation time as unix timestamp in milliseconds'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('last update time as unix timestamp in millisecond'),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIplistsTypeIpornet = os
  .route({
    method: 'GET',
    path: '/iplists/{type}/{ipornet}',
    tags: ['IP Lists'],
    summary: 'Find entry by ipornet',
    description: 'Returns the entry with the given ipornet if it exists.',
    successDescription: 'successful operation',
  })
  .input(v.object({ type: IPListTypeSchema, ipornet: v.string() }))
  .output(IPListEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIplistsTypeIpornet = os
  .route({
    method: 'PUT',
    path: '/iplists/{type}/{ipornet}',
    tags: ['IP Lists'],
    summary: 'Update IP list entry',
    description: 'Updates an existing IP list entry',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      type: IPListTypeSchema,
      ipornet: v.string(),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      mode: v.optional(IPListModeSchema),
      protocols: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
          ),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('creation time as unix timestamp in milliseconds'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('last update time as unix timestamp in millisecond'),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIplistsTypeIpornet = os
  .route({
    method: 'DELETE',
    path: '/iplists/{type}/{ipornet}',
    tags: ['IP Lists'],
    summary: 'Delete IP list entry',
    description: 'Deletes an existing IP list entry',
    successDescription: 'successful operation',
  })
  .input(v.object({ type: IPListTypeSchema, ipornet: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
