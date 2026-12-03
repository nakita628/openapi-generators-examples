import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CongressionalRecordSchema } from '../components'

const t = initTRPC.create()

export const congressionalRecordRouter = t.router({
  getCongressionalRecord: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        y: z.int().exactOptional(),
        m: z.int().exactOptional(),
        d: z.int().exactOptional(),
      }),
    )
    .output(CongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
