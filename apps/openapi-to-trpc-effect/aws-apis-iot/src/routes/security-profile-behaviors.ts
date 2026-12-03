import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BehaviorSchema, ValidateSecurityProfileBehaviorsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfileBehaviorsRouter = t.router({
  postSecurityProfileBehaviorsValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          behaviors: Schema.Array(BehaviorSchema)
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidateSecurityProfileBehaviorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
