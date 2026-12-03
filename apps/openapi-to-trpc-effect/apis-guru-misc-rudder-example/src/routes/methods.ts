import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MethodsSchema } from '../components'

const t = initTRPC.create()

export const methodsRouter = t.router({
  getMethods: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ methods: MethodsSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMethodsReload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ methods: MethodsSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
