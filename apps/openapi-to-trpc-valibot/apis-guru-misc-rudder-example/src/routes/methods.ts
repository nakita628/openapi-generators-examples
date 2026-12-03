import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MethodsSchema } from '../components'

const t = initTRPC.create()

export const methodsRouter = t.router({
  getMethods: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ methods: MethodsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMethodsReload: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ methods: MethodsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
