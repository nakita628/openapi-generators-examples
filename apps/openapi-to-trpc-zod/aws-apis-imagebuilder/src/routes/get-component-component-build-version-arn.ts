import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const GetComponentComponentBuildVersionArnRouter = t.router({
  getGetComponentComponentBuildVersionArn: t.procedure
    .input(
      z.object({
        componentBuildVersionArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
          ),
      }),
    )
    .output(GetComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
