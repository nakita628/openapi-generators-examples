import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(UnclaimedDraftCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(UnclaimedDraftCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftCreateEmbedded: t.procedure
    .input(Schema.toStandardSchemaV1(UnclaimedDraftCreateEmbeddedRequestSchema))
    .output(Schema.toStandardSchemaV1(UnclaimedDraftCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftCreateEmbeddedWithTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(UnclaimedDraftCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftEditAndResendSignatureRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature_request_id: Schema.String,
          client_id: Schema.String.annotate({
            description:
              'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
          }),
          editor_options: Schema.optionalKey(SubEditorOptionsSchema),
          is_for_embedded_signing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The request created from this draft will also be signable in embedded mode if set to `true`.',
            }),
          ),
          requester_email_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
            }),
          ),
          requesting_redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL you want signers redirected to after they successfully request a signature.',
            }),
          ),
          show_progress_stepper: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
          }),
          signing_redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL you want signers redirected to after they successfully sign.',
            }),
          ),
          test_mode: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnclaimedDraftCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
