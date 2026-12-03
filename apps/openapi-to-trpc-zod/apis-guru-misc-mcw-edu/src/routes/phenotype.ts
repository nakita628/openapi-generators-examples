import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const phenotypeRouter = t.router({
  getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), refRgdId: z.int32(), termString: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhenotypePhenominerChartSpeciesTypeKeyTermString: t.procedure
    .input(z.object({ speciesTypeKey: z.int32(), termString: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
