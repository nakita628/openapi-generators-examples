import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConnectionTokenSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedRACDeviceListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const racRouter = t.router({
  getRacConnectionTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          session__user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedConnectionTokenListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connection_token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_token_uuid: Schema.String.check(Schema.isUUID()),
          pk: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          provider: Schema.Number.check(Schema.isInt()),
          device: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connection_token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRacConnectionTokensConnectionTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_token_uuid: Schema.String.check(Schema.isUUID()),
          pk: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          device: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacConnectionTokensConnectionTokenUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connection_token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRacDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.Number.check(Schema.isInt()),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRACDeviceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
