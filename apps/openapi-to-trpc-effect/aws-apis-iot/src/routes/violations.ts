import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutVerificationStateOnViolationResponseSchema } from '../components'

const t = initTRPC.create()

export const violationsRouter = t.router({
  postViolationsVerificationStateViolationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          violationId: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9\-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          verificationState: Schema.Literals([
            'FALSE_POSITIVE',
            'BENIGN_POSITIVE',
            'TRUE_POSITIVE',
            'UNKNOWN',
          ]).annotate({ description: 'The verification state of the violation.' }),
          verificationStateDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^\p{Cntrl}]*/u),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'The description of the verification state of the violation (detect alarm).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutVerificationStateOnViolationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
