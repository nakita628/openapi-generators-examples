import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResponsePlanOutputSchema } from '../components'

const t = initTRPC.create()

export const getResponsePlanArnRouter = t.router({
  getGetResponsePlanArn: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
      }),
    )
    .output(GetResponsePlanOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
