import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResponseDefaultResourceSchema, SpotSetCreateSchema, SpotSetSchema } from '../components'

const t = initTRPC.create()

export const spotsetsRouter = t.router({
  getSpotsets: t.procedure.output(SpotSetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSpotsets: t.procedure
    .input(SpotSetCreateSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsetsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SpotSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsetsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        delete: z
          .boolean()
          .meta({
            description:
              'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
          })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
