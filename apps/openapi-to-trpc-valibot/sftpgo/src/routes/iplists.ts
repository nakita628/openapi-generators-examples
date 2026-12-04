import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        type: IPListTypeSchema,
        filter: v.optional(v.string()),
        from: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(IPListEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIplistsType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIplistsTypeIpornet: t.procedure
    .input(v.object({ type: IPListTypeSchema, ipornet: v.string() }))
    .output(IPListEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIplistsTypeIpornet: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIplistsTypeIpornet: t.procedure
    .input(v.object({ type: IPListTypeSchema, ipornet: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
