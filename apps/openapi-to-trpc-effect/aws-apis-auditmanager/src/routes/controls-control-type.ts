import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListControlsResponseSchema } from '../components'

const t = initTRPC.create()

export const controlsControlTypeRouter = t.router({
  getControlsControlType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controlType: Schema.Literals(['Standard', 'Custom']),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9+\/=]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Max results in the page.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListControlsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
