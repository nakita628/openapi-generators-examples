import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListOrganizationServiceAccessStatusResponseSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsServiceAccess: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(500).exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
      }),
    )
    .output(ListOrganizationServiceAccessStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsServiceAccess: t.procedure
    .input(
      z.object({
        Action: z
          .string()
          .min(0)
          .max(50)
          .meta({
            description:
              'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
          }),
      }),
    )
    .output(StartOrganizationServiceAccessUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
