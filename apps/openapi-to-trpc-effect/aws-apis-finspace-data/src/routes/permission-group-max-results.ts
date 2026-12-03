import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPermissionGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const permissionGroupMaxResultsRouter = t.router({
  getPermissionGroupMaxResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPermissionGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
