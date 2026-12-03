import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BehaviorSchema, ValidateSecurityProfileBehaviorsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfileBehaviorsRouter = t.router({
  postSecurityProfileBehaviorsValidate: t.procedure
    .input(
      v.object({
        behaviors: v.pipe(
          v.pipe(v.array(BehaviorSchema), v.maxLength(100)),
          v.description(
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          ),
        ),
      }),
    )
    .output(ValidateSecurityProfileBehaviorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
