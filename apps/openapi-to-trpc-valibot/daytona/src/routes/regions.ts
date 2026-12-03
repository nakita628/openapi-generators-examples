import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateRegionResponseSchema,
  CreateRegionSchema,
  RegenerateApiKeyResponseSchema,
  RegionSchema,
  SnapshotManagerCredentialsSchema,
} from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure.output(v.array(RegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegions: t.procedure
    .input(CreateRegionSchema)
    .output(CreateRegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRegionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        proxyUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Proxy URL for the region'),
            v.metadata({ examples: ['https://proxy.example.com'] }),
          ),
        ),
        sshGatewayUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('SSH Gateway URL for the region'),
            v.metadata({ examples: ['ssh://ssh-gateway.example.com'] }),
          ),
        ),
        snapshotManagerUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Snapshot Manager URL for the region'),
            v.metadata({ examples: ['https://snapshot-manager.example.com'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateProxyApiKey: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RegenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSshGatewayApiKey: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RegenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSnapshotManagerCredentials: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SnapshotManagerCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
