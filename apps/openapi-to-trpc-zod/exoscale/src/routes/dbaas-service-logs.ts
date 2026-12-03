import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceLogsRouter = t.router({
  postDbaasServiceLogsServiceName: t.procedure
    .input(
      z.object({
        'service-name': z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
          .meta({
            description: 'How many log entries to receive at most, up to 500 (default: 100)',
          })
          .exactOptional(),
        'sort-order': EnumSortOrderSchema.meta({
          description: 'Sort order for log messages (default: desc)',
        }).exactOptional(),
        offset: z.string().meta({ description: 'Opaque offset identifier' }).exactOptional(),
      }),
    )
    .output(DbaasServiceLogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
