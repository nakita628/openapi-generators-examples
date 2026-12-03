import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetProgrammaticAccessCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsProgrammaticEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          durationInMinutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(60),
              Schema.isLessThanOrEqualTo(720),
            ),
          ),
          environmentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProgrammaticAccessCredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
