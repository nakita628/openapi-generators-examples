import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InventoryCoverageMetadataSchema, InventoryCoverageSchema } from '../components'

const t = initTRPC.create()

export const inventoryCoverageRouter = t.router({
  getInventoryCoverage: t.procedure
    .input(
      v.object({
        'filter[npa]': v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Filter by npa')),
        ),
        'filter[nxx]': v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Filter by nxx')),
        ),
        'filter[administrative_area]': v.optional(
          v.pipe(v.string(), v.description('Filter by administrative area')),
        ),
        'filter[number_type]': v.optional(
          v.pipe(v.picklist(['did', 'toll-free']), v.description('Filter by number type')),
        ),
        'filter[phone_number_type]': v.optional(
          v.pipe(
            v.picklist(['local', 'toll_free', 'national', 'mobile', 'landline', 'shared_cost']),
            v.description('Filter by phone number type'),
          ),
        ),
        'filter[country_code]': v.optional(
          v.pipe(
            v.picklist(['US', 'CA', 'GB']),
            v.description('Filter by country. Defaults to US'),
          ),
        ),
        'filter[count]': v.optional(
          v.pipe(v.boolean(), v.description('Include count in the result')),
        ),
        'filter[groupBy]': v.pipe(
          v.picklist(['rate_center', 'locality', 'npa', 'national_destination_code', 'nxx']),
          v.description('Filter to group results'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(InventoryCoverageSchema), meta: InventoryCoverageMetadataSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
