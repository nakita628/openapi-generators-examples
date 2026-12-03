import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetServiceLastAccessedDetailsWithEntitiesRouter = t.router({
  getActionGetServiceLastAccessedDetailsWithEntities: t.procedure
    .input(
      z.object({
        JobId: z.string().length(36),
        ServiceNamespace: z
          .string()
          .regex(/[\w-]*/)
          .min(1)
          .max(64),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        Action: z.literal('GetServiceLastAccessedDetailsWithEntities'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLastAccessedDetailsWithEntities: t.procedure
    .input(
      z.object({
        Action: z.literal('GetServiceLastAccessedDetailsWithEntities'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
