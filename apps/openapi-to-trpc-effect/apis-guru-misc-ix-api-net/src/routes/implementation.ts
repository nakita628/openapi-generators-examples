import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImplementationResponseSchema } from '../components'

const t = initTRPC.create()

export const implementationRouter = t.router({
  getImplementation: t.procedure
    .output(Schema.toStandardSchemaV1(ImplementationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
