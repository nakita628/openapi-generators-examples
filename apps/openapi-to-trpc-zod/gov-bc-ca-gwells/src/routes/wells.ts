import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

const t = initTRPC.create()

export const wellsRouter = t.router({
  getWells: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().exactOptional(),
        previous: z.url().exactOptional(),
        results: z.array(WellListSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsTags: t.procedure
    .input(z.object({ search: z.string().exactOptional(), ordering: z.string().exactOptional() }))
    .output(z.array(WellTagSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellsTagFiles: t.procedure
    .input(z.object({ tag: z.string() }))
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
  getWellsWellTagNumber: t.procedure
    .input(z.object({ well_tag_number: z.int() }))
    .output(WellDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
