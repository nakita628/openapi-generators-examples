import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GeoFacilitiesResponseSchema, GeoFacilityReadResponseSchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()).exactOptional(),
        zip: z.string().exactOptional(),
        state: z.string().exactOptional(),
        lat: z.float32().exactOptional(),
        long: z.float32().exactOptional(),
        'bbox[]': z.array(z.float32()).length(4).exactOptional(),
        visn: z.number().exactOptional(),
        type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional(),
        'services[]': z.array(z.string()).exactOptional(),
        mobile: z.boolean().exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(GeoFacilityReadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
