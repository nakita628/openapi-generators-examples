import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExpiringBaseGrantModelSchema,
  PaginatedExpiringBaseGrantModelListSchema,
  PaginatedTokenModelListSchema,
  TokenModelSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth2AccessTokens: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedTokenModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AccessTokensId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TokenModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2AccessTokensId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2AccessTokensIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodes: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedExpiringBaseGrantModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ExpiringBaseGrantModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2AuthorizationCodesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2AuthorizationCodesIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RefreshTokens: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedTokenModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RefreshTokensId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TokenModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2RefreshTokensId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2RefreshTokensIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
