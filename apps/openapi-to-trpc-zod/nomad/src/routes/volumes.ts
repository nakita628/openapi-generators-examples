import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CSISnapshotCreateResponseSchema,
  CSISnapshotListResponseSchema,
  CSISnapshotSchema,
  CSIVolumeListExternalResponseSchema,
  CSIVolumeListStubSchema,
  CSIVolumeSchema,
} from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        node_id: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.array(CSIVolumeListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Volumes: z.array(CSIVolumeSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesExternal: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
      }),
    )
    .output(CSIVolumeListExternalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesSnapshot: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
      }),
    )
    .output(CSISnapshotListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumesSnapshot: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Snapshots: z.array(CSISnapshotSchema).exactOptional(),
      }),
    )
    .output(CSISnapshotCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesSnapshot: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
        snapshot_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
