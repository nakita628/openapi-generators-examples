import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SubEditorOptionsSchema,
  UnclaimedDraftCreateEmbeddedRequestSchema,
  UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  UnclaimedDraftCreateRequestSchema,
  UnclaimedDraftCreateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const unclaimedDraftRouter = t.router({
  postUnclaimedDraftCreate: t.procedure
    .input(UnclaimedDraftCreateRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftCreateEmbedded: t.procedure
    .input(UnclaimedDraftCreateEmbeddedRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftCreateEmbeddedWithTemplate: t.procedure
    .input(UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftEditAndResendSignatureRequestId: t.procedure
    .input(
      z.object({
        signature_request_id: z.string(),
        client_id: z
          .string()
          .meta({
            description:
              'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
          }),
        editor_options: SubEditorOptionsSchema.exactOptional(),
        is_for_embedded_signing: z
          .boolean()
          .meta({
            description:
              'The request created from this draft will also be signable in embedded mode if set to `true`.',
          })
          .exactOptional(),
        requester_email_address: z
          .email()
          .meta({
            description:
              "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
          })
          .exactOptional(),
        requesting_redirect_url: z
          .string()
          .meta({
            description:
              'The URL you want signers redirected to after they successfully request a signature.',
          })
          .exactOptional(),
        show_progress_stepper: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
          })
          .exactOptional(),
        signing_redirect_url: z
          .string()
          .meta({
            description: 'The URL you want signers redirected to after they successfully sign.',
          })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
