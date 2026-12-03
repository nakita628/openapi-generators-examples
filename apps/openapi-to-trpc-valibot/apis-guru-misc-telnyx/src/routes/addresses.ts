import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddressCreateSchema,
  AddressSchema,
  PaginationMetaSchema,
  ValidateAddressRequestSchema,
  ValidateAddressResultSchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[customer_reference][eq]': v.optional(v.string()),
        'filter[customer_reference][contains]': v.optional(v.string()),
        'filter[used_as_emergency]': v.optional(v.string(), 'null'),
        'filter[street_address][contains]': v.optional(v.string(), 'null'),
        'filter[address_book][eq]': v.optional(v.string(), 'null'),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'created_at',
              'first_name',
              'last_name',
              'business_name',
              'street_address',
            ]),
            'created_at',
          ),
          v.metadata({ examples: ['street_address'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(AddressSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddresses: t.procedure
    .input(AddressCreateSchema)
    .output(v.partial(v.object({ data: AddressSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddressesActionsValidate: t.procedure
    .input(ValidateAddressRequestSchema)
    .output(v.partial(v.object({ data: ValidateAddressResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AddressSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AddressSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
