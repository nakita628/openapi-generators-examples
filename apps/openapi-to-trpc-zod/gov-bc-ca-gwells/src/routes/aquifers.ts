import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

const t = initTRPC.create()

export const aquifersRouter = t.router({
  getAquifers: t.procedure
    .input(
      z.object({
        aquifer_id: z.number().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(AquiferSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersNames: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(AquiferSerializerBasicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferId: t.procedure
    .input(z.object({ aquifer_id: z.int() }))
    .output(AquiferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquifersAquiferIdFiles: t.procedure
    .input(z.object({ aquifer_id: z.string() }))
    .output(
      z.object({
        private: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
        public: z
          .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
