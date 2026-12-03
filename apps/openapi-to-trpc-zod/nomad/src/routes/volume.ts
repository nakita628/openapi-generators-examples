import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CSIVolumeSchema } from '../components'

const t = initTRPC.create()

export const volumeRouter = t.router({
  getVolumeCsiVolumeId: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        volumeId: z.string(),
      }),
    )
    .output(CSIVolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeId: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        volumeId: z.string(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Volumes: z.array(CSIVolumeSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeId: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        volumeId: z.string(),
        force: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeIdAction: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        volumeId: z.string(),
        action: z.string(),
        Namespace: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
        Volumes: z.array(CSIVolumeSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeIdAction: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        volumeId: z.string(),
        node: z.string().exactOptional(),
        action: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
