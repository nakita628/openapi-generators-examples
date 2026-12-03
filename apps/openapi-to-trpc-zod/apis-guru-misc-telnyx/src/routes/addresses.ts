import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[customer_reference][eq]': z.string().exactOptional(),
        'filter[customer_reference][contains]': z.string().exactOptional(),
        'filter[used_as_emergency]': z.string().default('null').exactOptional(),
        'filter[street_address][contains]': z.string().default('null').exactOptional(),
        'filter[address_book][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'first_name', 'last_name', 'business_name', 'street_address'])
          .default('created_at')
          .meta({ examples: ['street_address'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AddressSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddresses: t.procedure
    .input(AddressCreateSchema)
    .output(z.object({ data: AddressSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddressesActionsValidate: t.procedure
    .input(ValidateAddressRequestSchema)
    .output(z.object({ data: ValidateAddressResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AddressSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AddressSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
