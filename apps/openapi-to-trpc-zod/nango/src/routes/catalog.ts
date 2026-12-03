import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogFunctionDetailSchema,
  CatalogFunctionSchema,
  CatalogProviderSchema,
} from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogProviders: t.procedure
    .input(
      z.object({
        search: z.string().min(1).max(255).exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CatalogProviderSchema),
        pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProvider: t.procedure
    .input(z.object({ provider: z.string() }))
    .output(z.object({ data: CatalogProviderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctions: t.procedure
    .input(
      z.object({
        provider: z.string(),
        type: z.enum(['sync', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CatalogFunctionSchema),
        pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogProvidersProviderFunctionsName: t.procedure
    .input(
      z.object({
        provider: z.string(),
        name: z.string(),
        type: z.enum(['sync', 'tool']).exactOptional(),
      }),
    )
    .output(z.object({ data: CatalogFunctionDetailSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
