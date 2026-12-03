import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateRegionResponseSchema,
  CreateRegionSchema,
  RegenerateApiKeyResponseSchema,
  RegionSchema,
  SnapshotManagerCredentialsSchema,
} from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure.output(z.array(RegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegions: t.procedure
    .input(CreateRegionSchema)
    .output(CreateRegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRegionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        proxyUrl: z
          .string()
          .nullable()
          .meta({
            description: 'Proxy URL for the region',
            examples: ['https://proxy.example.com'],
          })
          .exactOptional(),
        sshGatewayUrl: z
          .string()
          .nullable()
          .meta({
            description: 'SSH Gateway URL for the region',
            examples: ['ssh://ssh-gateway.example.com'],
          })
          .exactOptional(),
        snapshotManagerUrl: z
          .string()
          .nullable()
          .meta({
            description: 'Snapshot Manager URL for the region',
            examples: ['https://snapshot-manager.example.com'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateProxyApiKey: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RegenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSshGatewayApiKey: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RegenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegionsIdRegenerateSnapshotManagerCredentials: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SnapshotManagerCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
