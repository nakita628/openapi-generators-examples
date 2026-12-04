import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiResponseSchema,
  IPListEntrySchema,
  IPListModeSchema,
  IPListTypeSchema,
} from '../components'

const t = initTRPC.create()

export const iplistsRouter = t.router({
  getIplistsType: t.procedure
    .input(
      z.object({
        type: IPListTypeSchema,
        filter: z.string().exactOptional(),
        from: z.string().exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(IPListEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIplistsType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIplistsTypeIpornet: t.procedure
    .input(z.object({ type: IPListTypeSchema, ipornet: z.string() }))
    .output(IPListEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIplistsTypeIpornet: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIplistsTypeIpornet: t.procedure
    .input(z.object({ type: IPListTypeSchema, ipornet: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
