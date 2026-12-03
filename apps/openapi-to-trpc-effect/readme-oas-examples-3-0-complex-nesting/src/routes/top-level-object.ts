import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ObjectOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const topLevelObjectRouter = t.router({
  postTopLevelObjectOfEverything: t.procedure
    .input(Schema.toStandardSchemaV1(ObjectOfEverythingSchema))
    .output(Schema.toStandardSchemaV1(ObjectOfEverythingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
