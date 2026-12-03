import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CSIVolumeSchema } from '../components'

const t = initTRPC.create()

export const volumeRouter = t.router({
  getVolumeCsiVolumeId: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        volumeId: v.string(),
      }),
    )
    .output(CSIVolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeId: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        volumeId: v.string(),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Volumes: v.optional(v.array(CSIVolumeSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeId: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        volumeId: v.string(),
        force: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeIdAction: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        volumeId: v.string(),
        action: v.string(),
        Namespace: v.optional(v.string()),
        Region: v.optional(v.string()),
        SecretID: v.optional(v.string()),
        Volumes: v.optional(v.array(CSIVolumeSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeIdAction: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        volumeId: v.string(),
        node: v.optional(v.string()),
        action: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
