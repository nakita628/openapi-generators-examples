import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CatSchema, DogSchema } from '../components'

const t = initTRPC.create()

export const embeddedDiscriminatorRouter = t.router({
  patchEmbeddedDiscriminator: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([CatSchema, DogSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
