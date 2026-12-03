import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InventoryCoverageMetadataSchema, InventoryCoverageSchema } from '../components'

const t = initTRPC.create()

export const inventoryCoverageRouter = t.router({
  getInventoryCoverage: t.procedure
    .input(
      z.object({
        'filter[npa]': z.int().meta({ description: 'Filter by npa' }).exactOptional(),
        'filter[nxx]': z.int().meta({ description: 'Filter by nxx' }).exactOptional(),
        'filter[administrative_area]': z
          .string()
          .meta({ description: 'Filter by administrative area' })
          .exactOptional(),
        'filter[number_type]': z
          .enum(['did', 'toll-free'])
          .meta({ description: 'Filter by number type' })
          .exactOptional(),
        'filter[phone_number_type]': z
          .enum(['local', 'toll_free', 'national', 'mobile', 'landline', 'shared_cost'])
          .meta({ description: 'Filter by phone number type' })
          .exactOptional(),
        'filter[country_code]': z
          .enum(['US', 'CA', 'GB'])
          .meta({ description: 'Filter by country. Defaults to US' })
          .exactOptional(),
        'filter[count]': z
          .boolean()
          .meta({ description: 'Include count in the result' })
          .exactOptional(),
        'filter[groupBy]': z
          .enum(['rate_center', 'locality', 'npa', 'national_destination_code', 'nxx'])
          .meta({ description: 'Filter to group results' }),
      }),
    )
    .output(
      z.object({
        data: z.array(InventoryCoverageSchema).exactOptional(),
        meta: InventoryCoverageMetadataSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
