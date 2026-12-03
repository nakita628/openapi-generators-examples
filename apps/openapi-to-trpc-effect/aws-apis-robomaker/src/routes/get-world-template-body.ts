import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorldTemplateBodyResponseSchema } from '../components'

const t = initTRPC.create()

export const getWorldTemplateBodyRouter = t.router({
  postGetWorldTemplateBody: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/arn:.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1224, {
                expected: 'a string of at most 1224 characters',
              }),
            ).annotate({ description: 'The Amazon Resource Name (arn) of the world template.' }),
          ),
          generationJob: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/arn:.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1224, {
                expected: 'a string of at most 1224 characters',
              }),
            ).annotate({
              description: 'The Amazon Resource Name (arn) of the world generator job.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorldTemplateBodyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
