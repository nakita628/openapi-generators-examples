import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  postInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String, data: Schema.optionalKey(Schema.Struct({})) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
