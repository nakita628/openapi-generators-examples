import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntitiesSchema, EntityDataSchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure.output(z.array(EntitiesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEntities: t.procedure.output(z.array(EntityDataSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
