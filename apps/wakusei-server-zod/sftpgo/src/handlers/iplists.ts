import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      type: IPListTypeSchema,
      filter: z.string().exactOptional(),
      from: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(IPListEntrySchema))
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
    z.object({
      type: IPListTypeSchema,
      ipornet: z
        .string()
        .meta({
          description:
            'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
        })
        .exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      mode: IPListModeSchema.exactOptional(),
      protocols: z
        .int()
        .meta({
          description:
            'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
        })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'creation time as unix timestamp in milliseconds' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in millisecond' })
        .exactOptional(),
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
  .input(z.object({ type: IPListTypeSchema, ipornet: z.string() }))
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
    z.object({
      type: IPListTypeSchema,
      ipornet: z.string(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      mode: IPListModeSchema.exactOptional(),
      protocols: z
        .int()
        .meta({
          description:
            'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
        })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'creation time as unix timestamp in milliseconds' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in millisecond' })
        .exactOptional(),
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
  .input(z.object({ type: IPListTypeSchema, ipornet: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
