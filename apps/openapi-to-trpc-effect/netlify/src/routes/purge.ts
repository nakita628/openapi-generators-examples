import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PurgeSchema } from '../components'

const t = initTRPC.create()

export const purgeRouter = t.router({
  postPurge: t.procedure.input(Schema.toStandardSchemaV1(PurgeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
