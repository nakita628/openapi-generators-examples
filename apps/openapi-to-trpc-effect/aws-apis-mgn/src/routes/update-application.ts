import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const UpdateApplicationRouter = t.router({
  postUpdateApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationID: Schema.String.check(
            Schema.isPattern(/^app-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 21, {
              expected: 'a string of 21 characters',
            }),
          ).annotate({ description: 'Application ID.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[^\x00]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 600, {
                expected: 'a string of at most 600 characters',
              }),
            ).annotate({ description: 'Application description.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[^\s\x00]( *[^\s\x00])*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Application name.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
