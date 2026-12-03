import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnySchema } from '../components'

const t = initTRPC.create()

export const graphqlRouter = t.router({
  postGraphql: t.procedure.output(Schema.toStandardSchemaV1(AnySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGraphqlMutation: t.procedure.output(Schema.toStandardSchemaV1(AnySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
