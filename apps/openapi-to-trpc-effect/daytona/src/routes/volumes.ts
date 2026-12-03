import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateVolumeSchema, VolumeDtoSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ includeDeleted: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VolumeDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVolumeSchema))
    .output(Schema.toStandardSchemaV1(VolumeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesVolumeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VolumeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesByNameName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(VolumeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
