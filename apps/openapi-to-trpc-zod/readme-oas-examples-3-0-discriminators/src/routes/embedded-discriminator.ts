import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CatSchema, DogSchema } from '../components'

const t = initTRPC.create()

export const embeddedDiscriminatorRouter = t.router({
  patchEmbeddedDiscriminator: t.procedure.input(z.xor([CatSchema, DogSchema])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
