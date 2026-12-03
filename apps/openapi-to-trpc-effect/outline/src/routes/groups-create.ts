import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsCreateRouter = t.router({
  postGroupsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Designers'] }),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            ).annotate({ description: 'A short description of the group.' }),
          ),
          icon: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An icon or emoji to use as the group icon.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
              description: 'The color of the group icon in hex format.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(GroupSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
