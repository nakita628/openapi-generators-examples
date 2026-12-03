import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionSetInstanceProtectionRouter = t.router({
  getActionSetInstanceProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceIds: Schema.Array(XmlStringMaxLen19Schema),
          AutoScalingGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ProtectedFromScaleIn: Schema.Boolean,
          Action: Schema.Literal('SetInstanceProtection'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetInstanceProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetInstanceProtection'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
