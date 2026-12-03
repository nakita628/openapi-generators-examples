import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventsDescriptionBodySchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const descriptionRouter = t.router({
  postDescriptionGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(EventsDescriptionBodySchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
