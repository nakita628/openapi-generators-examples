import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IdentitySchemaSchema, IdentitySchemasSchema } from '../components'

const t = initTRPC.create()

export const schemasRouter = t.router({
  getSchemas: t.procedure
    .input(
      z.object({
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(IdentitySchemasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemasId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IdentitySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
