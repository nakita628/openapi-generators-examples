import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SyncResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncResourceTypeResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceType: Schema.Literals(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
          resource: Schema.String.check(
            Schema.isPattern(/\S+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
