import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const CabwiseRouter = t.router({
  getCabwiseSearch: t.procedure
    .input(
      z.object({
        lat: z.number(),
        lon: z.number(),
        optype: z.string().exactOptional(),
        wc: z.string().exactOptional(),
        radius: z.number().exactOptional(),
        name: z.string().exactOptional(),
        maxResults: z.int32().exactOptional(),
        legacyFormat: z.boolean().exactOptional(),
        forceXml: z.boolean().exactOptional(),
        twentyFourSevenOnly: z.boolean().exactOptional(),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
