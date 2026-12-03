import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const announcementsRouter = t.router({
  getAnnouncements: t.procedure
    .output(Schema.toStandardSchemaV1(Paths1GetResponses200ContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnnouncements: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          announcement: Schema.optionalKey(
            Schema.Struct({
              creation_date: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              file_internal: Schema.optionalKey(Schema.String),
              filename: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
              size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              src_ip_address: Schema.optionalKey(Schema.String),
              url: Schema.optionalKey(
                Schema.Struct({
                  download: Schema.optionalKey(Schema.String),
                  href: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
