import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MultischemaOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const multischemaRouter = t.router({
  postMultischemaOfEverything: t.procedure
    .input(Schema.toStandardSchemaV1(MultischemaOfEverythingSchema))
    .output(Schema.toStandardSchemaV1(MultischemaOfEverythingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
