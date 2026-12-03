import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProjectSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProjectsIdFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        format: z.enum(['json', 'xml']).default('xml'),
        '.format': z.string(),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsFormat: t.procedure
    .input(
      z.object({
        updatedSince: z.iso.date(),
        format: z.enum(['json', 'xml']).default('json'),
        '.format': z.string(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        lastUpdated: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
