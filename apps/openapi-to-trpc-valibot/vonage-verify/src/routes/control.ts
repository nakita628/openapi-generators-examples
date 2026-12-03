import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ControlErrorResponseSchema, ControlResponseSchema } from '../components'

const t = initTRPC.create()

export const controlRouter = t.router({
  postControlFormat: t.procedure
    .input(v.object({ format: v.picklist(['json', 'xml']) }))
    .output(v.union([ControlResponseSchema, ControlErrorResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
