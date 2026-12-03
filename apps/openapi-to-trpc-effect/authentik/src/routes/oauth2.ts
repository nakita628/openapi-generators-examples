import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTokenModelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AccessTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TokenModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2AccessTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AccessTokensIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedExpiringBaseGrantModelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ExpiringBaseGrantModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2AuthorizationCodesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodesIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RefreshTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTokenModelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RefreshTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TokenModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2RefreshTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RefreshTokensIdUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
