import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sksTemplateRouter = t.router({
  getSksTemplateKubeVersionVariant: t.procedure
    .input(z.object({ 'kube-version': z.string(), variant: z.enum(['standard', 'nvidia']) }))
    .output(z.object({ 'active-template': z.uuid().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
