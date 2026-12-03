import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateVolumeSchema, VolumeDtoSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(z.object({ includeDeleted: z.boolean().exactOptional() }))
    .output(z.array(VolumeDtoSchema))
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
    .input(z.object({ volumeId: z.string() }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeId: t.procedure.input(z.object({ volumeId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVolumesByNameName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
