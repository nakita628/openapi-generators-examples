import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPrincipalPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const principalPoliciesXAmznIotPrincipalRouter = t.router({
  getPrincipalPoliciesXAmznIotPrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/]+={0,2}/),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          isAscendingOrder: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPrincipalPoliciesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
