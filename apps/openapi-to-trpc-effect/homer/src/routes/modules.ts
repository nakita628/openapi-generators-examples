import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModulesStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const modulesRouter = t.router({
  getModules: t.procedure
    .output(Schema.toStandardSchemaV1(ModulesStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
