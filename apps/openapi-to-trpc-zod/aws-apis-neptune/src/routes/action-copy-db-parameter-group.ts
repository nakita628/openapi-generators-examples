import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBParameterGroupRouter = t.router({
  getActionCopyDBParameterGroup: t.procedure
    .input(
      z.object({
        SourceDBParameterGroupIdentifier: z.string(),
        TargetDBParameterGroupIdentifier: z.string(),
        TargetDBParameterGroupDescription: z.string(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CopyDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBParameterGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CopyDBParameterGroup'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
