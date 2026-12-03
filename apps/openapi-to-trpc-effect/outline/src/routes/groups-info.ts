import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsInfoRouter = t.router({
  postGroupsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the group.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(GroupSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
