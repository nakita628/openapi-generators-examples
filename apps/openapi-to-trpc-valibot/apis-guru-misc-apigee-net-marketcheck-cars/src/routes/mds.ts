import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MdsSchema } from '../components'

const t = initTRPC.create()

export const mdsRouter = t.router({
  getMdsCar: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        vin: v.optional(v.pipe(v.string(), v.minCodePoints(10))),
        exact: v.optional(v.boolean(), false),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        zip: v.optional(v.string()),
        msa_code: v.optional(v.string()),
        debug: v.optional(v.boolean(), false),
        include_sold: v.optional(v.boolean(), false),
        country: v.optional(v.picklist(['US', 'CA', 'us', 'ca']), 'US'),
        state: v.optional(v.string()),
        city: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used', 'certified'])),
        lease_term: v.optional(v.string()),
        lease_down_payment: v.optional(v.string()),
        lease_emp: v.optional(v.string()),
        finance_loan_term: v.optional(v.string()),
        finance_loan_apr: v.optional(v.string()),
        finance_emp: v.optional(v.string()),
        finance_down_payment: v.optional(v.string()),
        finance_down_payment_per: v.optional(v.string()),
        carfax_1_owner: v.optional(v.picklist(['true', 'false'])),
        carfax_clean_title: v.optional(v.picklist(['true', 'false'])),
        year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        dealer_id: v.optional(v.string()),
        source: v.optional(v.string()),
        body_type: v.optional(v.string()),
        body_subtype: v.optional(v.string()),
        vehicle_type: v.optional(v.string()),
        cylinders: v.optional(v.string()),
        transmission: v.optional(v.string()),
        doors: v.optional(v.string()),
        drivetrain: v.optional(v.string()),
        exterior_color: v.optional(v.string()),
        interior_color: v.optional(v.string()),
        base_exterior_color: v.optional(v.string()),
        base_interior_color: v.optional(v.string()),
        engine: v.optional(v.string()),
        engine_size: v.optional(v.string()),
        engine_aspiration: v.optional(v.string()),
        engine_block: v.optional(v.string()),
        highway_mpg_range: v.optional(v.string()),
        city_mpg_range: v.optional(v.string()),
        miles_range: v.optional(v.string()),
        price_range: v.optional(v.string()),
        msrp_range: v.optional(v.string()),
        dom_range: v.optional(v.string()),
        dealership_group_name: v.optional(v.string()),
        dom_active_range: v.optional(v.string()),
        dom_180_range: v.optional(v.string()),
        fuel_type: v.optional(v.string()),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        engine_size_range: v.optional(v.string()),
      }),
    )
    .output(MdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
