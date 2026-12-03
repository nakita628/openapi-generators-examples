import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NewVolumeSchema, VolumeAndTokenSchema, VolumeSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(VolumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(NewVolumeSchema))
    .output(Schema.toStandardSchemaV1(VolumeAndTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesVolumeID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String })))
    .output(Schema.toStandardSchemaV1(VolumeAndTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
