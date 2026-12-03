import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasServiceNameSchema, DbaasTaskSchema } from '../components'

const t = initTRPC.create()

export const dbaasTaskRouter = t.router({
  getDbaasTaskServiceId: t.procedure
    .input(z.object({ service: DbaasServiceNameSchema, id: z.uuid() }))
    .output(DbaasTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
