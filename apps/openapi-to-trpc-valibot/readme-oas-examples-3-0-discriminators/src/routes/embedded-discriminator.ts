import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CatSchema, DogSchema } from '../components'

const t = initTRPC.create()

export const embeddedDiscriminatorRouter = t.router({
  patchEmbeddedDiscriminator: t.procedure.input(v.union([CatSchema, DogSchema])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
