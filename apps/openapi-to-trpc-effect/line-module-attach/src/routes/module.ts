import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachModuleResponseSchema } from '../components'

const t = initTRPC.create()

export const moduleRouter = t.router({
  postModuleAuthV1Token: t.procedure
    .output(Schema.toStandardSchemaV1(AttachModuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
