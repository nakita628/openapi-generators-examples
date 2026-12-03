import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        template_id: v.string(),
        allow_edit_ccs: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This allows the requester to enable/disable to add or change CC roles when editing the template.',
          ),
        ),
        cc_roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
            ),
          ),
        ),
        editor_options: v.optional(SubEditorOptionsSchema),
        force_signer_roles: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Provide users the ability to review/edit the template signer roles.'),
        ),
        force_subject_message: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Provide users the ability to review/edit the template subject and message.',
          ),
        ),
        merge_fields: v.optional(
          v.pipe(
            v.array(SubMergeFieldSchema),
            v.description(
              'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
            ),
          ),
        ),
        preview_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
          ),
        ),
        show_preview: v.pipe(
          v.optional(v.boolean(), false),
          v.description('This allows the requester to enable the editor/preview experience.'),
        ),
        show_progress_stepper: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
          ),
        ),
        test_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
          ),
        ),
      }),
    )
    .output(EmbeddedEditUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmbeddedSignUrlSignatureId: t.procedure
    .input(v.object({ signature_id: v.string() }))
    .output(EmbeddedSignUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
