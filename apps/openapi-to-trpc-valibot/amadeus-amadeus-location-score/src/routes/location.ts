import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategoryRatedAreasSchema, MetaSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const locationRouter = t.router({
  getLocationAnalyticsCategoryRatedAreas: t.procedure
    .input(v.object({ latitude: v.number(), longitude: v.number() }))
    .output(
      v.partial(
        v.object({
          data: v.array(CategoryRatedAreasSchema),
          meta: MetaSchema,
          warnings: v.array(WarningSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
