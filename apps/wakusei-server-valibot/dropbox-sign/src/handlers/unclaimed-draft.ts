import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SubEditorOptionsSchema,
  UnclaimedDraftCreateEmbeddedRequestSchema,
  UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  UnclaimedDraftCreateRequestSchema,
  UnclaimedDraftCreateResponseSchema,
} from '../components'

export const postUnclaimedDraftCreate = os
  .route({
    method: 'POST',
    path: '/unclaimed_draft/create',
    tags: ['Unclaimed Draft'],
    summary: 'Create Unclaimed Draft',
    description:
      'Creates a new Draft that can be claimed using the claim URL. The first authenticated user to access the URL will claim the Draft and will be shown either the "Sign and send" or the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a 404.',
    successDescription: 'successful operation',
  })
  .input(UnclaimedDraftCreateRequestSchema)
  .output(UnclaimedDraftCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnclaimedDraftCreateEmbedded = os
  .route({
    method: 'POST',
    path: '/unclaimed_draft/create_embedded',
    tags: ['Unclaimed Draft'],
    summary: 'Create Embedded Unclaimed Draft',
    description:
      'Creates a new Draft that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
    successDescription: 'successful operation',
  })
  .input(UnclaimedDraftCreateEmbeddedRequestSchema)
  .output(UnclaimedDraftCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnclaimedDraftCreateEmbeddedWithTemplate = os
  .route({
    method: 'POST',
    path: '/unclaimed_draft/create_embedded_with_template',
    tags: ['Unclaimed Draft'],
    summary: 'Create Embedded Unclaimed Draft with Template',
    description:
      'Creates a new Draft with a previously saved template(s) that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
    successDescription: 'successful operation',
  })
  .input(UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema)
  .output(UnclaimedDraftCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnclaimedDraftEditAndResendSignatureRequestId = os
  .route({
    method: 'POST',
    path: '/unclaimed_draft/edit_and_resend/{signature_request_id}',
    tags: ['Unclaimed Draft'],
    summary: 'Edit and Resend Unclaimed Draft',
    description:
      "Creates a new signature request from an embedded request that can be edited prior to being sent to the recipients. Parameter `test_mode` can be edited prior to request. Signers can be edited in embedded editor. Requester's email address will remain unchanged if `requester_email_address` parameter is not set.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      signature_request_id: v.string(),
      client_id: v.pipe(
        v.string(),
        v.description(
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
        ),
      ),
      editor_options: v.optional(SubEditorOptionsSchema),
      is_for_embedded_signing: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The request created from this draft will also be signable in embedded mode if set to `true`.',
          ),
        ),
      ),
      requester_email_address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
          ),
        ),
      ),
      requesting_redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL you want signers redirected to after they successfully request a signature.',
          ),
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
      signing_redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL you want signers redirected to after they successfully sign.'),
        ),
      ),
      test_mode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
      ),
    }),
  )
  .output(UnclaimedDraftCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
