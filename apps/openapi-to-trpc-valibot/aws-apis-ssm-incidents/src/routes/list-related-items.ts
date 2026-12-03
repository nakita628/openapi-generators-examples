import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRelatedItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const listRelatedItemsRouter = t.router({
  postListRelatedItems: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
          ),
        ),
      }),
    )
    .output(ListRelatedItemsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
