import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema, UserAuthConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBProxyRouter = t.router({
  getActionCreateDBProxy: t.procedure
    .input(
      v.object({
        DBProxyName: v.string(),
        EngineFamily: v.picklist(['MYSQL', 'POSTGRESQL', 'SQLSERVER']),
        Auth: v.array(UserAuthConfigSchema),
        RoleArn: v.string(),
        VpcSubnetIds: v.array(StringSchema),
        VpcSecurityGroupIds: v.optional(v.array(StringSchema)),
        RequireTLS: v.optional(v.boolean()),
        IdleClientTimeout: v.optional(v.pipe(v.number(), v.integer())),
        DebugLogging: v.optional(v.boolean()),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateDBProxy'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBProxy: t.procedure
    .input(v.object({ Action: v.literal('CreateDBProxy'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
