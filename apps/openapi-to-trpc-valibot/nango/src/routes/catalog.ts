import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatalogFunctionDetailSchema,
  CatalogFunctionSchema,
  CatalogProviderSchema,
} from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogProviders: t.procedure
    .input(
      v.object({
        search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
      }),
    )
    .output(
      v.object({
        data: v.array(CatalogProviderSchema),
        pagination: v.object({
          total: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProvider: t.procedure
    .input(v.object({ provider: v.string() }))
    .output(v.object({ data: CatalogProviderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctions: t.procedure
    .input(
      v.object({
        provider: v.string(),
        type: v.optional(v.picklist(['sync', 'tool'])),
        search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
      }),
    )
    .output(
      v.object({
        data: v.array(CatalogFunctionSchema),
        pagination: v.object({
          total: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctionsName: t.procedure
    .input(
      v.object({
        provider: v.string(),
        name: v.string(),
        type: v.optional(v.picklist(['sync', 'tool'])),
      }),
    )
    .output(v.object({ data: CatalogFunctionDetailSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
