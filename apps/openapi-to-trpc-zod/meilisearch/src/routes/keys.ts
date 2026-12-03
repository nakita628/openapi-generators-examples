import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateApiKeySchema, KeyViewSchema, PaginationViewKeyViewSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(z.object({ offset: z.int().min(0).default(0), limit: z.int().min(0).default(20) }))
    .output(PaginationViewKeyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(CreateApiKeySchema)
    .output(KeyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysUidOrKey: t.procedure
    .input(z.object({ uidOrKey: z.string() }))
    .output(KeyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysUidOrKey: t.procedure.input(z.object({ uidOrKey: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchKeysUidOrKey: t.procedure
    .input(
      z.object({
        uidOrKey: z.string(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['This key is used to update documents in the products index'] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ examples: ['Indexing Products API key'] })
          .exactOptional(),
      }),
    )
    .output(KeyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
