import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const GroupsRouter = t.router({
  postGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetGroupsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
