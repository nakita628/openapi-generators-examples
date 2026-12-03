import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GeoFacilitiesResponseSchema, GeoFacilityReadResponseSchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      v.object({
        ids: v.optional(v.array(v.string())),
        zip: v.optional(v.string()),
        state: v.optional(v.string()),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        long: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        'bbox[]': v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.length(4),
          ),
        ),
        visn: v.optional(v.number()),
        type: v.optional(v.picklist(['health', 'cemetery', 'benefits', 'vet_center'])),
        'services[]': v.optional(v.array(v.string())),
        mobile: v.optional(v.boolean()),
        page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
        per_page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          10n,
        ),
      }),
    )
    .output(GeoFacilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFacilitiesAll: t.procedure.output(GeoFacilitiesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFacilitiesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GeoFacilityReadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
