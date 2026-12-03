import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UntagResourceRouter = t.router({
  postUntagResource: t.procedure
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
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
          ),
        ),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200)),
          v.description(
            'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
          ),
        ),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
