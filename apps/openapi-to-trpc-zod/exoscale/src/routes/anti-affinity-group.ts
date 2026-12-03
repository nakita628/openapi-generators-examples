import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AntiAffinityGroupSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const antiAffinityGroupRouter = t.router({
  getAntiAffinityGroup: t.procedure
    .output(z.object({ 'anti-affinity-groups': z.array(AntiAffinityGroupSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAntiAffinityGroup: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Anti-affinity Group name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Anti-affinity Group description' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAntiAffinityGroupId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(AntiAffinityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAntiAffinityGroupId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
