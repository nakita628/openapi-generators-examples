import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateBlueGreenDeploymentRouter = t.router({
  getActionCreateBlueGreenDeployment: t.procedure
    .input(
      z.object({
        BlueGreenDeploymentName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(60),
        Source: z
          .string()
          .regex(/^arn:[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(2048),
        TargetEngineVersion: z
          .string()
          .regex(/[0-9A-Za-z-_.]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        TargetDBParameterGroupName: z
          .string()
          .regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/)
          .min(1)
          .max(255)
          .exactOptional(),
        TargetDBClusterParameterGroupName: z
          .string()
          .regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/)
          .min(1)
          .max(255)
          .exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateBlueGreenDeployment: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
