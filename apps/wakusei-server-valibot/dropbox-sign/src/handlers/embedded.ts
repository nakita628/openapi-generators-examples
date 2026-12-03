import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmbeddedEditUrlResponseSchema,
  EmbeddedSignUrlResponseSchema,
  SubEditorOptionsSchema,
  SubMergeFieldSchema,
} from '../components'

export const postEmbeddedEditUrlTemplateId = os
  .route({
    method: 'POST',
    path: '/embedded/edit_url/{template_id}',
    tags: ['Embedded'],
    summary: 'Get Embedded Template Edit URL',
    description:
      'Retrieves an embedded object containing a template url that can be opened in an iFrame. Note that only templates created via the embedded template process are available to be edited with this endpoint.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      template_id: v.string(),
      allow_edit_ccs: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This allows the requester to enable/disable to add or change CC roles when editing the template.',
          ),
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
      force_signer_roles: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Provide users the ability to review/edit the template signer roles.'),
        ),
      ),
      force_subject_message: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Provide users the ability to review/edit the template subject and message.',
          ),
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
      preview_only: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
          ),
        ),
      ),
      show_preview: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('This allows the requester to enable the editor/preview experience.'),
        ),
      ),
      show_progress_stepper: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
          ),
        ),
      ),
      test_mode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
          ),
        ),
      ),
    }),
  )
  .output(EmbeddedEditUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmbeddedSignUrlSignatureId = os
  .route({
    method: 'GET',
    path: '/embedded/sign_url/{signature_id}',
    tags: ['Embedded'],
    summary: 'Get Embedded Sign URL',
    description:
      'Retrieves an embedded object containing a signature url that can be opened in an iFrame. Note that templates created via the embedded template process will only be accessible through the API.',
    successDescription: 'successful operation',
  })
  .input(v.object({ signature_id: v.string() }))
  .output(EmbeddedSignUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
