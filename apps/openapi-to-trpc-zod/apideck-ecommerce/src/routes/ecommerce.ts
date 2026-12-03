import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: EcommerceCustomersFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEcommerceCustomersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceCustomersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEcommerceCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceOrders: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: EcommerceOrdersFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEcommerceOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceOrdersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEcommerceOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceProducts: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceProductsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceStore: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
