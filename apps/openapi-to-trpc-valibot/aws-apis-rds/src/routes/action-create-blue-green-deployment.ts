import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateBlueGreenDeploymentRouter = t.router({
  getActionCreateBlueGreenDeployment: t.procedure
    .input(
      v.object({
        BlueGreenDeploymentName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(60),
        ),
        Source: v.pipe(
          v.string(),
          v.regex(/^arn:[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        TargetEngineVersion: v.optional(
          v.pipe(v.string(), v.regex(/[0-9A-Za-z-_.]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        TargetDBParameterGroupName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
        TargetDBClusterParameterGroupName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateBlueGreenDeployment'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateBlueGreenDeployment: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateBlueGreenDeployment'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
