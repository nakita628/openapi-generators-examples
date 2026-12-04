import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      type: IPListTypeSchema,
      'filter?': type('string'),
      'from?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(IPListEntrySchema).array())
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
    type({
      type: IPListTypeSchema,
      'ipornet?': type('string').describe(
        'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
      ),
      'description?': type('string').describe('optional description'),
      'mode?': IPListModeSchema,
      'protocols?': type('number.integer').describe(
        'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
      ),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('creation time as unix timestamp in milliseconds'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in millisecond'),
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
  .input(type({ type: IPListTypeSchema, ipornet: type('string') }))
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
    type({
      type: IPListTypeSchema,
      ipornet: type('string'),
      'description?': type('string').describe('optional description'),
      'mode?': IPListModeSchema,
      'protocols?': type('number.integer').describe(
        'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
      ),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('creation time as unix timestamp in milliseconds'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in millisecond'),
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
  .input(type({ type: IPListTypeSchema, ipornet: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
