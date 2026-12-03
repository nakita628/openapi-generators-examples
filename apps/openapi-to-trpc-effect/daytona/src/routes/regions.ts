import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRegionResponseSchema,
  CreateRegionSchema,
  RegenerateApiKeyResponseSchema,
  RegionSchema,
  SnapshotManagerCredentialsSchema,
} from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RegionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRegionSchema))
    .output(Schema.toStandardSchemaV1(CreateRegionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          proxyUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Proxy URL for the region',
              jsonSchemaExamples: ['https://proxy.example.com'],
            }),
          ),
          sshGatewayUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'SSH Gateway URL for the region',
              jsonSchemaExamples: ['ssh://ssh-gateway.example.com'],
            }),
          ),
          snapshotManagerUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Snapshot Manager URL for the region',
              jsonSchemaExamples: ['https://snapshot-manager.example.com'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateProxyApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegenerateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSshGatewayApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegenerateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSnapshotManagerCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SnapshotManagerCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
