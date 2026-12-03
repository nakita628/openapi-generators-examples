import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeregisterResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const DeregisterResourceRouter = t.router({
  postDeregisterResource: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
          ),
        ),
      }),
    )
    .output(DeregisterResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
