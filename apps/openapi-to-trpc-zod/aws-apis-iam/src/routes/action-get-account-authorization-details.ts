import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetAccountAuthorizationDetailsRouter = t.router({
  getActionGetAccountAuthorizationDetails: t.procedure
    .input(
      z.object({
        Filter: z.array(EntityTypeSchema).exactOptional(),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        Action: z.literal('GetAccountAuthorizationDetails'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountAuthorizationDetails: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('GetAccountAuthorizationDetails'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
