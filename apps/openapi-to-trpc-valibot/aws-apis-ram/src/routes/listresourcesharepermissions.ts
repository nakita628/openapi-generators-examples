import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResourceSharePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listresourcesharepermissionsRouter = t.router({
  postListresourcesharepermissions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        resourceShareArn: v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
          ),
        ),
      }),
    )
    .output(ListResourceSharePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
