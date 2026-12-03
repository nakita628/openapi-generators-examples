import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const macrosRouter = t.router({
  postMacrosMacroIdRun: t.procedure
    .input(
      z.object({
        macroId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        async: z
          .boolean()
          .meta({
            description:
              'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
          })
          .exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
              }),
          )
          .meta({
            description:
              'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
          })
          .exactOptional(),
        params: z
          .record(
            z.string(),
            z
              .object({})
              .meta({
                description:
                  'map of custom key-value pairs that can optionally parametrize the macro execution',
              }),
          )
          .meta({
            description:
              'map of custom key-value pairs that can optionally parametrize the macro execution',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
