import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BehaviorSchema, ValidateSecurityProfileBehaviorsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfileBehaviorsRouter = t.router({
  postSecurityProfileBehaviorsValidate: t.procedure
    .input(
      z.object({
        behaviors: z
          .array(BehaviorSchema)
          .max(100)
          .meta({
            description:
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          }),
      }),
    )
    .output(ValidateSecurityProfileBehaviorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
