import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateVolumeSchema, VolumeDtoSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(v.partial(v.object({ includeDeleted: v.boolean() })))
    .output(v.array(VolumeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(CreateVolumeSchema)
    .output(VolumeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesVolumeId: t.procedure
    .input(v.object({ volumeId: v.string() }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeId: t.procedure.input(v.object({ volumeId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVolumesByNameName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
