import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FacilityListSchema, FindFacilitiesIncludeParameterInnerSchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(FindFacilitiesIncludeParameterInnerSchema)),
          exclude: Schema.Array(FindFacilitiesIncludeParameterInnerSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['address'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FacilityListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
