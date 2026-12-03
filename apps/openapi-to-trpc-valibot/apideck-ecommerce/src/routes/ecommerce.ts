import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EcommerceCustomersFilterSchema,
  EcommerceOrdersFilterSchema,
  GetEcommerceCustomerResponseSchema,
  GetEcommerceCustomersResponseSchema,
  GetEcommerceOrderResponseSchema,
  GetEcommerceOrdersResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
  GetStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ecommerceRouter = t.router({
  getEcommerceCustomers: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(EcommerceCustomersFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEcommerceCustomersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceCustomersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEcommerceCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceOrders: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(EcommerceOrdersFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEcommerceOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceOrdersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEcommerceOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceProducts: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceProductsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceStore: t.procedure
    .input(
      v.object({ raw: v.optional(v.boolean(), false), fields: v.optional(v.nullable(v.string())) }),
    )
    .output(GetStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
