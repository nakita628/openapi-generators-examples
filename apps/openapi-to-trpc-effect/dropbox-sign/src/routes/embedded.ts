import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EmbeddedEditUrlResponseSchema,
  EmbeddedSignUrlResponseSchema,
  SubEditorOptionsSchema,
  SubMergeFieldSchema,
} from '../components'

const t = initTRPC.create()

export const embeddedRouter = t.router({
  postEmbeddedEditUrlTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          allow_edit_ccs: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This allows the requester to enable/disable to add or change CC roles when editing the template.',
          }),
          cc_roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
            }),
          ),
          editor_options: Schema.optionalKey(SubEditorOptionsSchema),
          force_signer_roles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Provide users the ability to review/edit the template signer roles.',
          }),
          force_subject_message: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Provide users the ability to review/edit the template subject and message.',
          }),
          merge_fields: Schema.optionalKey(
            Schema.Array(SubMergeFieldSchema).annotate({
              description:
                'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
            }),
          ),
          preview_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
          }),
          show_preview: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'This allows the requester to enable the editor/preview experience.',
          }),
          show_progress_stepper: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
          }),
          test_mode: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmbeddedEditUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmbeddedSignUrlSignatureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ signature_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmbeddedSignUrlResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
