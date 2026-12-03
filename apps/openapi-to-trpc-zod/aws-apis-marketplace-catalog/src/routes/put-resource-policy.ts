import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutResourcePolicyRouter = t.router({
  postPutResourcePolicy: t.procedure
    .input(
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
          }),
        Policy: z
          .string()
          .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
          .min(1)
          .max(10240)
          .meta({ description: 'The policy document to set; formatted in JSON.' }),
      }),
    )
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
