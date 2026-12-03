import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TrafficSourceIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachTrafficSourcesRouter = t.router({
  getActionAttachTrafficSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AutoScalingGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          TrafficSources: Schema.Array(TrafficSourceIdentifierSchema),
          Action: Schema.Literal('AttachTrafficSources'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachTrafficSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AttachTrafficSources'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
