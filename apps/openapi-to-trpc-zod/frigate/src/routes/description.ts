import { initTRPC, TRPCError } from '@trpc/server'
import { EventsDescriptionBodySchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const descriptionRouter = t.router({
  postDescriptionGenerate: t.procedure
    .input(EventsDescriptionBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
