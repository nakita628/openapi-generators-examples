import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRelatedItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const listRelatedItemsRouter = t.router({
  postListRelatedItems: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
          }),
      }),
    )
    .output(ListRelatedItemsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
