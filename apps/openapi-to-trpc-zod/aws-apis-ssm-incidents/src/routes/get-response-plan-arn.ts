import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetResponsePlanOutputSchema } from '../components'

const t = initTRPC.create()

export const getResponsePlanArnRouter = t.router({
  getGetResponsePlanArn: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
      }),
    )
    .output(GetResponsePlanOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
