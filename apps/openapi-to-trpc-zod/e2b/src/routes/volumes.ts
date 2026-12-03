import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NewVolumeSchema, VolumeAndTokenSchema, VolumeSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure.output(z.array(VolumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVolumes: t.procedure
    .input(NewVolumeSchema)
    .output(VolumeAndTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesVolumeID: t.procedure
    .input(z.object({ volumeID: z.string() }))
    .output(VolumeAndTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeID: t.procedure.input(z.object({ volumeID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
