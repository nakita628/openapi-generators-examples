import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PostureFieldListResponseSchema } from '../components'

const t = initTRPC.create()

export const postureFieldsRouter = t.router({
  getPostureFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Literals([
              'firezone',
              'intune',
              'iru',
              'defender',
              'santa',
              'sentinelone',
              'sophos',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostureFieldListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
