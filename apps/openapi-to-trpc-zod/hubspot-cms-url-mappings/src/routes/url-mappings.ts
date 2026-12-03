import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UrlMappingSchema } from '../components'

const t = initTRPC.create()

export const urlMappingsRouter = t.router({
  getUrlMappings202609UrlMappings: t.procedure
    .output(z.array(UrlMappingSchema).meta({ examples: [null] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUrlMappings202609UrlMappings: t.procedure.input(UrlMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUrlMappings202609UrlMappingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(UrlMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUrlMappings202609UrlMappingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
