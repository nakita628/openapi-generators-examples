import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
  PlanListSchema,
} from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      z.object({
        categories: z.array(FindOrganizationDevicesCategoriesParameterInnerSchema).exactOptional(),
        type: FindPlansTypeParameterSchema.exactOptional(),
        slug: z
          .string()
          .meta({ examples: ['c3.small.x86'] })
          .exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PlanListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
