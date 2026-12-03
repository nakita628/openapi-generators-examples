import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateGlobalClusterRouter = t.router({
  getActionCreateGlobalCluster: t.procedure
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        SourceDBClusterIdentifier: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        DatabaseName: z.string().exactOptional(),
        StorageEncrypted: z.boolean().exactOptional(),
        Action: z.literal('CreateGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalCluster: t.procedure
    .input(z.object({ Action: z.literal('CreateGlobalCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
