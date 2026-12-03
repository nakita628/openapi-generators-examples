import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegmentsAccounts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
          }).annotate({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }).fields,
          ...Schema.Struct({
            data: Schema.Array(
              Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                description: 'Segment details',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
          }).annotate({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }).fields,
          ...Schema.Struct({
            data: Schema.Array(
              Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                description: 'Segment details',
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
