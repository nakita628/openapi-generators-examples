import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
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
              'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
          }),
          Tags: Schema.Array(TagSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(200))
            .annotate({
              description:
                'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
