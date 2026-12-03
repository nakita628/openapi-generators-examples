import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const DeregisterResourceRouter = t.router({
  postDeregisterResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String.annotate({
            description:
              'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeregisterResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
