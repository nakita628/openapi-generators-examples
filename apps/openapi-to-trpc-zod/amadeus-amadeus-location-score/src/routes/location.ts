import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CategoryRatedAreasSchema, MetaSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const locationRouter = t.router({
  getLocationAnalyticsCategoryRatedAreas: t.procedure
    .input(z.object({ latitude: z.number(), longitude: z.number() }))
    .output(
      z.object({
        data: z.array(CategoryRatedAreasSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
        warnings: z.array(WarningSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
