import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, UserAuthConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBProxyRouter = t.router({
  getActionModifyDBProxy: t.procedure
    .input(
      z.object({
        DBProxyName: z.string(),
        NewDBProxyName: z.string().exactOptional(),
        Auth: z.array(UserAuthConfigSchema).exactOptional(),
        RequireTLS: z.boolean().exactOptional(),
        IdleClientTimeout: z.int().exactOptional(),
        DebugLogging: z.boolean().exactOptional(),
        RoleArn: z.string().exactOptional(),
        SecurityGroups: z.array(StringSchema).exactOptional(),
        Action: z.literal('ModifyDBProxy'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBProxy: t.procedure
    .input(z.object({ Action: z.literal('ModifyDBProxy'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
