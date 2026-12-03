import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getYearMonthJson: t.procedure
    .input(
      z.object({
        year: z.int32().min(1851).max(2030).default(2016),
        month: z.int32().min(1).max(12).default(1),
      }),
    )
    .output(
      z.object({
        response: z
          .object({
            docs: z.array(DocSchema).exactOptional(),
            meta: z
              .object({
                hits: z.int().exactOptional(),
                offset: z.int().exactOptional(),
                time: z.int().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
