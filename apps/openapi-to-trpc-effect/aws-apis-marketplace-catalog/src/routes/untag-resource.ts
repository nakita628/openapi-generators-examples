import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UntagResourceRouter = t.router({
  postUntagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
          }),
          TagKeys: Schema.Array(TagKeySchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(200))
            .annotate({
              description:
                'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
