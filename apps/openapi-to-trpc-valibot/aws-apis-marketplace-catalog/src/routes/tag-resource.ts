import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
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
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
          ),
        ),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
          v.description(
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
