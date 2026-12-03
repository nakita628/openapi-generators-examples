import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionDetachInstancesRouter = t.router({
  getActionDetachInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceIds: Schema.optionalKey(Schema.Array(XmlStringMaxLen19Schema)),
          AutoScalingGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ShouldDecrementDesiredCapacity: Schema.Boolean,
          Action: Schema.Literal('DetachInstances'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DetachInstances'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
