import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesRemindersApiVVersionFileId: t.procedure
    .input(
      z.object({
        version: z.string().regex(/^1$/),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ dueDate: z.string().nullable() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsFilesRemindersApiVVersionFileId: t.procedure
    .input(
      z.object({
        version: z.string().regex(/^1$/),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        dueDate: z.string().meta({ description: 'ISO 8601 formatted date time string' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesRemindersApiVVersionFileId: t.procedure
    .input(
      z.object({
        version: z.string().regex(/^1$/),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
