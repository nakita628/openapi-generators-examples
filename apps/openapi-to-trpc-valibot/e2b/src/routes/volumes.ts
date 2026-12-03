import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NewVolumeSchema, VolumeAndTokenSchema, VolumeSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure.output(v.array(VolumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVolumes: t.procedure
    .input(NewVolumeSchema)
    .output(VolumeAndTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesVolumeID: t.procedure
    .input(v.object({ volumeID: v.string() }))
    .output(VolumeAndTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeID: t.procedure.input(v.object({ volumeID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
