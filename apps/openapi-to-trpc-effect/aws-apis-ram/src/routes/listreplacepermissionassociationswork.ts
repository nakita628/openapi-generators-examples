import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListReplacePermissionAssociationsWorkResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const listreplacepermissionassociationsworkRouter = t.router({
  postListreplacepermissionassociationswork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          workIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['IN_PROGRESS', 'COMPLETED', 'FAILED']).annotate({
              description:
                'Specifies that you want to see only the details about requests with a status that matches this value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReplacePermissionAssociationsWorkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
