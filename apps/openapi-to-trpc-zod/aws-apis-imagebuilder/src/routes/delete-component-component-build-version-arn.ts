import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteComponentComponentBuildVersionArnRouter = t.router({
  deleteDeleteComponentComponentBuildVersionArn: t.procedure
    .input(
      z.object({
        componentBuildVersionArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
      }),
    )
    .output(DeleteComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
