import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTagsForResourceRouter = t.router({
  postListTagsForResource: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
