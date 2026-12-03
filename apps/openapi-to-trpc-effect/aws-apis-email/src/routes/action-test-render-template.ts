import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionTestRenderTemplateRouter = t.router({
  getActionTestRenderTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          TemplateData: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 262144, {
              expected: 'a string of at most 262144 characters',
            }),
          ),
          Action: Schema.Literal('TestRenderTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestRenderTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('TestRenderTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
