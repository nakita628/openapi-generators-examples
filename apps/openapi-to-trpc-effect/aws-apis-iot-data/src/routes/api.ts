import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListNamedShadowsForThingResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiThingsShadowListNamedShadowsForThingThingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNamedShadowsForThingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
