import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const templatesDescCachedUploadRouter = t.router({
  postTemplatesDescCachedUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.Struct({
            allow_additional_properties: Schema.optionalKey(Schema.Boolean),
            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
            document: Schema.optionalKey(
              Schema.Struct({
                id: Schema.String,
                metadata: Schema.Struct({
                  filename: Schema.String,
                  mime_type: Schema.Literal('application/pdf'),
                  size: Schema.Number.check(Schema.isInt()),
                }),
                storage: Schema.Literal('cache'),
              }),
            ),
            editable_submissions: Schema.optionalKey(Schema.Boolean),
            expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
            expire_after: Schema.optionalKey(Schema.Number),
            expire_submissions: Schema.optionalKey(Schema.Boolean),
            footer_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            header_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.NullOr(Schema.String),
            public_submissions: Schema.optionalKey(Schema.Boolean),
            public_web_form: Schema.optionalKey(Schema.Boolean),
            redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            scss: Schema.optionalKey(Schema.NullOr(Schema.String)),
            slack_webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            template_type: Schema.optionalKey(Schema.Literals(['pdf', 'html'])),
            webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              template: {
                document: {
                  id: 'b6903dbfb15c13bbad1444c35064df9e',
                  metadata: {
                    filename: 'fw8ben-presigned.pdf',
                    mime_type: 'application/pdf',
                    size: 5885,
                  },
                  storage: 'cache',
                },
                name: 'Test Template Presigned',
              },
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            allow_additional_properties: Schema.Boolean,
            description: Schema.NullOr(Schema.String),
            editable_submissions: Schema.Boolean,
            expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
            expire_after: Schema.optionalKey(Schema.Number),
            expire_submissions: Schema.Boolean,
            id: Schema.String,
            locked: Schema.Boolean,
            name: Schema.NullOr(Schema.String),
            parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            path: Schema.optionalKey(Schema.String),
            public_submissions: Schema.Boolean,
            public_web_form: Schema.Boolean,
            redirect_url: Schema.NullOr(Schema.String),
            slack_webhook_url: Schema.NullOr(Schema.String),
            template_type: Schema.String,
            webhook_url: Schema.NullOr(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['page_dimensions'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
