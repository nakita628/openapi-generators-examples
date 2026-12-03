import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShuttleAgentCredentialsSchema,
  ShuttleSystemCreateRequestSchema,
  ShuttleSystemSchema,
  ShuttleSystemsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleSystemsRouter = t.router({
  getShuttleSystems: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShuttleSystemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystems: t.procedure
    .input(ShuttleSystemCreateRequestSchema)
    .output(ShuttleSystemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleSystemsShuttleSystemId: t.procedure
    .input(z.object({ shuttle_system_id: z.string() }))
    .output(ShuttleSystemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSystemsShuttleSystemId: t.procedure
    .input(
      z.object({
        shuttle_system_id: z.string(),
        name: z
          .string()
          .min(1)
          .meta({
            description: 'The updated display name for the shuttle system.',
            examples: ['NYC File Server (Primary)'],
          })
          .exactOptional(),
      }),
    )
    .output(ShuttleSystemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSystemsShuttleSystemId: t.procedure
    .input(z.object({ shuttle_system_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystemsShuttleSystemIdIssueRegistrationToken: t.procedure
    .input(z.object({ shuttle_system_id: z.string() }))
    .output(ShuttleAgentCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
