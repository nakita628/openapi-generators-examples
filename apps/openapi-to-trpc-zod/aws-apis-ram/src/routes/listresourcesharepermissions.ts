import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResourceSharePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listresourcesharepermissionsRouter = t.router({
  postListresourcesharepermissions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
          }),
      }),
    )
    .output(ListResourceSharePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
