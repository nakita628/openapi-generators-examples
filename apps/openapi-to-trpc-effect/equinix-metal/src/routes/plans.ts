import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
  PlanListSchema,
} from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(
            Schema.Array(FindOrganizationDevicesCategoriesParameterInnerSchema),
          ),
          type: Schema.optionalKey(FindPlansTypeParameterSchema),
          slug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['c3.small.x86'] }),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
