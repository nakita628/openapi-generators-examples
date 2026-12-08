import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountNameSchema, ResourceIDSchema } from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  putPoliciesAccountPolicyIdentifier: t.procedure
    .input(z.object({ account: AccountNameSchema, identifier: ResourceIDSchema }))
    .output(
      z
        .object({
          created_roles: z.object({}).exactOptional(),
          version: z.number().exactOptional(),
        })
        .meta({
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAccountPolicyIdentifier: t.procedure
    .input(z.object({ account: AccountNameSchema, identifier: ResourceIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesAccountPolicyIdentifier: t.procedure
    .input(z.object({ account: AccountNameSchema, identifier: ResourceIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
