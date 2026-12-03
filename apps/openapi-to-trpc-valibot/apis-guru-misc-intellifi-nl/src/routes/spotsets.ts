import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(SpotSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsetsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        delete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
            ),
          ),
        ),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
