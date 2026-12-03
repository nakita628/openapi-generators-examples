import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3MediaFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String.annotate({
            jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
