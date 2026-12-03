import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsFilesVersionsPreview: t.procedure
    .input(
      z.object({
        file: z.string().default('').exactOptional(),
        x: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(44n)
          .exactOptional(),
        y: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(44n)
          .exactOptional(),
        version: z.string().default('').exactOptional(),
        mimeFallback: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
