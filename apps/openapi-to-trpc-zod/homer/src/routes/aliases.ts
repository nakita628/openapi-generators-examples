import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[alias]': z.string().exactOptional(),
        'filter[ip]': z.string().exactOptional(),
        'filter[capture_id]': z.string().exactOptional(),
      }),
    )
    .output(AliasListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliases: t.procedure
    .input(AliasStructSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesAliasId: t.procedure
    .input(
      z.object({
        aliasId: z.string(),
        id: z.int().exactOptional(),
        guid: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        port: z.int().exactOptional(),
        mask: z.int().exactOptional(),
        capture_id: z.string().exactOptional(),
        status: z.boolean().exactOptional(),
        custom_image: z
          .string()
          .meta({
            description: 'Optional image URL shown with this alias in the UI / enriched rows',
          })
          .exactOptional(),
        tag1: z.string().meta({ description: 'Free-form tag (e.g. device type)' }).exactOptional(),
        tag2: z.string().meta({ description: 'Free-form tag (e.g. OS)' }).exactOptional(),
        tag3: z.string().exactOptional(),
        tag4: z.string().exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliasesAliasId: t.procedure.input(z.object({ aliasId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
