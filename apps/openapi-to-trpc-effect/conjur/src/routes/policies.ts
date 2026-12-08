import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountNameSchema, ResourceIDSchema } from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  putPoliciesAccountPolicyIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_roles: Schema.optionalKey(Schema.Struct({})),
          version: Schema.optionalKey(Schema.Number),
        }).annotate({
          jsonSchemaExamples: [
            {
              created_roles: {
                'myorg:host:database/db-host': {
                  id: 'myorg:host:database/db-host',
                  api_key: '309yzpa1n5kp932waxw6d37x4hew2x8ve8w11m8xn92acfy672m929en',
                },
              },
              version: 1,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAccountPolicyIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesAccountPolicyIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
