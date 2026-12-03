import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      template_id: z.string(),
      allow_edit_ccs: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This allows the requester to enable/disable to add or change CC roles when editing the template.',
        })
        .exactOptional(),
      cc_roles: z
        .array(z.string())
        .meta({
          description:
            'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
        })
        .exactOptional(),
      editor_options: SubEditorOptionsSchema.exactOptional(),
      force_signer_roles: z
        .boolean()
        .default(false)
        .meta({
          description: 'Provide users the ability to review/edit the template signer roles.',
        })
        .exactOptional(),
      force_subject_message: z
        .boolean()
        .default(false)
        .meta({
          description: 'Provide users the ability to review/edit the template subject and message.',
        })
        .exactOptional(),
      merge_fields: z
        .array(SubMergeFieldSchema)
        .meta({
          description:
            'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
        })
        .exactOptional(),
      preview_only: z
        .boolean()
        .default(false)
        .meta({
          description:
            "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
        })
        .exactOptional(),
      show_preview: z
        .boolean()
        .default(false)
        .meta({ description: 'This allows the requester to enable the editor/preview experience.' })
        .exactOptional(),
      show_progress_stepper: z
        .boolean()
        .default(true)
        .meta({
          description:
            'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        })
        .exactOptional(),
      test_mode: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
        })
        .exactOptional(),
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
  .input(z.object({ signature_id: z.string() }))
  .output(EmbeddedSignUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
