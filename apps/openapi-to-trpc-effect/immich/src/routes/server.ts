import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LicenseKeyDtoSchema,
  ServerAboutResponseDtoSchema,
  ServerApkLinksDtoSchema,
  ServerConfigDtoSchema,
  ServerFeaturesDtoSchema,
  ServerMediaTypesResponseDtoSchema,
  ServerPingResponseSchema,
  ServerStatsResponseDtoSchema,
  ServerStorageResponseDtoSchema,
  ServerVersionHistoryResponseDtoSchema,
  ServerVersionResponseDtoSchema,
  UserLicenseSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const serverRouter = t.router({
  getServerAbout: t.procedure
    .output(Schema.toStandardSchemaV1(ServerAboutResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerApkLinks: t.procedure
    .output(Schema.toStandardSchemaV1(ServerApkLinksDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerConfig: t.procedure
    .output(Schema.toStandardSchemaV1(ServerConfigDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerFeatures: t.procedure
    .output(Schema.toStandardSchemaV1(ServerFeaturesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerLicense: t.procedure.output(Schema.toStandardSchemaV1(UserLicenseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServerLicense: t.procedure
    .input(Schema.toStandardSchemaV1(LicenseKeyDtoSchema))
    .output(Schema.toStandardSchemaV1(UserLicenseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServerLicense: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServerMediaTypes: t.procedure
    .output(Schema.toStandardSchemaV1(ServerMediaTypesResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerPing: t.procedure
    .output(Schema.toStandardSchemaV1(ServerPingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerStatistics: t.procedure
    .output(Schema.toStandardSchemaV1(ServerStatsResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerStorage: t.procedure
    .output(Schema.toStandardSchemaV1(ServerStorageResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerVersion: t.procedure
    .output(Schema.toStandardSchemaV1(ServerVersionResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerVersionCheck: t.procedure
    .output(Schema.toStandardSchemaV1(VersionCheckStateResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServerVersionHistory: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ServerVersionHistoryResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
