import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MethodsSchema } from '../components'

const t = initTRPC.create()

export const methodsRouter = t.router({
  getMethods: t.procedure
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ methods: MethodsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMethodsReload: t.procedure
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ methods: MethodsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
