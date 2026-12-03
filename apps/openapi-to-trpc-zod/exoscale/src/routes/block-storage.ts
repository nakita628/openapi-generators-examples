import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlockStorageSnapshotRefSchema,
  BlockStorageVolumeSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const blockStorageRouter = t.router({
  putBlockStorageIdAttach: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        instance: InstanceRefSchema.meta({
          description:
            'Instance to attach to, this can only be done if the volume is not currently attached',
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockStorageId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BlockStorageVolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().max(255).nullable().meta({ description: 'Volume name' }).exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlockStorageId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlockStorageIdCreateSnapshot: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Snapshot name' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageIdResizeVolume: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Volume size in GiB' }),
      }),
    )
    .output(BlockStorageVolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageIdDetach: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockStorage: t.procedure
    .input(z.object({ 'instance-id': z.uuid().exactOptional() }))
    .output(
      z.object({ 'block-storage-volumes': z.array(BlockStorageVolumeSchema).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlockStorage: t.procedure
    .input(
      z.object({
        name: z.string().max(255).meta({ description: 'Volume name' }).exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        'block-storage-snapshot': BlockStorageSnapshotRefSchema.meta({
          description: 'Block storage snapshot',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
