import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const masterBrandsRouter = t.router({
  getMasterBrands: t.procedure
    .input(
      z.object({
        sort: z.literal('mid').exactOptional(),
        sort_direction: z.literal('ascending').exactOptional(),
        mixin: z.array(z.literal('images')).exactOptional(),
        mid: z.array(z.string()).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        page_size: z.int().max(300).default(10).exactOptional(),
        partner_id: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          )
          .exactOptional(),
        partner_pid: z
          .array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8)
              .default('s0000001'),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
