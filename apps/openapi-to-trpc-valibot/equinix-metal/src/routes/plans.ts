import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
  PlanListSchema,
} from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      v.partial(
        v.object({
          categories: v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
          type: FindPlansTypeParameterSchema,
          slug: v.pipe(v.string(), v.metadata({ examples: ['c3.small.x86'] })),
          include: v.array(v.string()),
          exclude: v.array(v.string()),
        }),
      ),
    )
    .output(PlanListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
