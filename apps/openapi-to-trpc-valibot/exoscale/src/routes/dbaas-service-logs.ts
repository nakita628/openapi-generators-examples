import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceLogsRouter = t.router({
  postDbaasServiceLogsServiceName: t.procedure
    .input(
      v.object({
        'service-name': v.string(),
        limit: v.optional(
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
              v.minValue(1n),
              v.maxValue(500n),
            ),
            v.description('How many log entries to receive at most, up to 500 (default: 100)'),
          ),
        ),
        'sort-order': v.optional(
          v.pipe(EnumSortOrderSchema, v.description('Sort order for log messages (default: desc)')),
        ),
        offset: v.optional(v.pipe(v.string(), v.description('Opaque offset identifier'))),
      }),
    )
    .output(DbaasServiceLogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
