import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProviderResourcePaginatedResponseSchema, ProviderResourceSchema } from '../components'

const t = initTRPC.create()

export const providerRouter = t.router({
  getProviderProviderResourceName: t.procedure
    .input(
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ProviderResourcePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProviderProviderResourceName: t.procedure
    .input(
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
      }),
    )
    .output(ProviderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderProviderResourceNameId: t.procedure
    .input(
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    )
    .output(ProviderResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderProviderResourceNameId: t.procedure
    .input(
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    )
    .output(ProviderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProviderProviderResourceNameId: t.procedure
    .input(
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    )
    .output(ProviderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
