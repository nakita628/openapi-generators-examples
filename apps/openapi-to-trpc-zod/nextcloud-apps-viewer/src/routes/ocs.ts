import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsViewerApiV1ConfigKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        value: z
          .xor([
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.boolean(),
          ])
          .meta({
            description:
              'Its new value: a number for a setting with a range, true or false for a toggle',
          }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            key: z.string(),
            value: z.xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.boolean(),
            ]),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
