import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeregisterResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const DeregisterResourceRouter = t.router({
  postDeregisterResource: t.procedure
    .input(
      z.object({
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
          }),
      }),
    )
    .output(DeregisterResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
