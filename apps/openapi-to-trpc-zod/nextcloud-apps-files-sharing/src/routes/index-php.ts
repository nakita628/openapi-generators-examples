import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShareInfoSchema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpSTokenPreview: t.procedure.input(z.object({ token: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpAppsFilesSharingPublicpreviewToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        file: z.string().default('').exactOptional(),
        x: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(32n)
          .exactOptional(),
        y: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(32n)
          .exactOptional(),
        a: z.boolean().default(false).exactOptional(),
        mimeFallback: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpAppsFilesSharingShareinfo: t.procedure
    .input(
      z.object({
        t: z.string().meta({ description: 'Token of the share' }),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Password of the share' })
          .exactOptional(),
        dir: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Subdirectory to get info about' })
          .exactOptional(),
        depth: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .meta({ description: 'Maximum depth to get info about' })
          .exactOptional(),
      }),
    )
    .output(ShareInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
