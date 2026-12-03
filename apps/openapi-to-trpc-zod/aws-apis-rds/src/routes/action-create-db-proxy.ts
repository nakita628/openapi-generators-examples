import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema, UserAuthConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBProxyRouter = t.router({
  getActionCreateDBProxy: t.procedure
    .input(
      z.object({
        DBProxyName: z.string(),
        EngineFamily: z.enum(['MYSQL', 'POSTGRESQL', 'SQLSERVER']),
        Auth: z.array(UserAuthConfigSchema),
        RoleArn: z.string(),
        VpcSubnetIds: z.array(StringSchema),
        VpcSecurityGroupIds: z.array(StringSchema).exactOptional(),
        RequireTLS: z.boolean().exactOptional(),
        IdleClientTimeout: z.int().exactOptional(),
        DebugLogging: z.boolean().exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBProxy'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBProxy: t.procedure
    .input(z.object({ Action: z.literal('CreateDBProxy'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
