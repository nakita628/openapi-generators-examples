import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DiskSnapshotSchema, DiskWithCursorSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const disksRouter = t.router({
  getDisks: t.procedure
    .input(
      z.object({
        ownerId: z.array(z.string()).exactOptional(),
        diskId: z.array(Paths1disks1DiskIdParameters0Schema).exactOptional(),
        name: z.array(z.string()).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        serviceId: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(DiskWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisks: t.procedure
    .input(
      z.object({ name: z.string(), sizeGB: z.int(), mountPath: z.string(), serviceId: z.string() }),
    )
    .output(
      z.object({
        id: Paths1disks1DiskIdParameters0Schema,
        name: z.string(),
        sizeGB: z.int(),
        mountPath: z.string(),
        serviceId: z.string().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisksDiskId: t.procedure
    .input(
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDisksDiskId: t.procedure
    .input(
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDisksDiskId: t.procedure
    .input(
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
        name: z.string().exactOptional(),
        sizeGB: z.int().exactOptional(),
        mountPath: z.string().exactOptional(),
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisksDiskIdSnapshots: t.procedure
    .input(z.object({ diskId: z.string() }))
    .output(z.array(DiskSnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisksDiskIdSnapshotsRestore: t.procedure
    .input(
      z.object({
        diskId: z.string(),
        snapshotKey: z.string(),
        instanceId: InstanceIdSchema.exactOptional(),
      }),
    )
    .output(Paths1disksPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
