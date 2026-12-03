import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceTypeSchema } from '../components'

const t = initTRPC.create()

export const instanceTypeRouter = t.router({
  getInstanceTypeId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(InstanceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceType: t.procedure
    .output(z.object({ 'instance-types': z.array(InstanceTypeSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
