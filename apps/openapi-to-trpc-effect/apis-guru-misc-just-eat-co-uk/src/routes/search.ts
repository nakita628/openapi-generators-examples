import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AutoCompleteSearchResponseSchema, RestaurantSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAutocompleteTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          searchTerm: Schema.String,
          latlong: Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2)),
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutoCompleteSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchRestaurantsTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          searchTerm: Schema.String,
          latlong: Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2)),
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestaurantSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
